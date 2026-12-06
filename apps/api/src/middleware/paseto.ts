import { AppError, toProblemDetails } from '@acme/utils';
import type { MiddlewareHandler } from 'hono';
import type { AppContext, PasetoPayload } from '../types';

const le64 = (n: number): Uint8Array => {
  const buf = new Uint8Array(8);
  let val = BigInt(n);
  for (let i = 0; i < 8; i++) {
    buf[i] = Number(val & 0xffn);
    val >>= 8n;
  }
  return buf;
};

const pae = (pieces: readonly Uint8Array[]): Uint8Array => {
  let totalLength = 8;
  for (const piece of pieces) {
    totalLength += 8 + piece.length;
  }
  const output = new Uint8Array(totalLength);
  output.set(le64(pieces.length), 0);
  let offset = 8;
  for (const piece of pieces) {
    output.set(le64(piece.length), offset);
    offset += 8;
    output.set(piece, offset);
    offset += piece.length;
  }
  return output;
};

const base64UrlDecode = (input: string): Uint8Array => {
  let base64 = input.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4 !== 0) {
    base64 += '=';
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};

const toBufferSource = (bytes: Uint8Array): ArrayBuffer => {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
};

const parseTokenParts = (
  rawToken: string,
): {
  payloadBytes: Uint8Array;
  signatureBytes: Uint8Array;
  paeBytes: Uint8Array;
} => {
  const parts = rawToken.split('.');
  if (parts.length < 3 || parts[0] !== 'v4' || parts[1] !== 'public') {
    throw new Error('Malformed PASETO v4 token structure.');
  }

  const rawPayloadAndSig = base64UrlDecode(parts[2] ?? '');
  if (rawPayloadAndSig.length < 64) {
    throw new Error('Token payload too short for Ed25519 signature.');
  }

  const payloadBytes = rawPayloadAndSig.slice(0, rawPayloadAndSig.length - 64);
  const signatureBytes = rawPayloadAndSig.slice(rawPayloadAndSig.length - 64);
  const footerBytes = parts[3] ? base64UrlDecode(parts[3]) : new Uint8Array(0);

  const encoder = new TextEncoder();
  const headerBytes = encoder.encode('v4.public.');
  const paeBytes = pae([headerBytes, payloadBytes, footerBytes]);

  return { payloadBytes, signatureBytes, paeBytes };
};

const verifyEd25519 = async (
  publicKeyHex: string,
  signatureBytes: Uint8Array,
  paeBytes: Uint8Array,
): Promise<void> => {
  const hexMatches = publicKeyHex.match(/.{1,2}/g) ?? [];
  const pubKeyBytes = new Uint8Array(hexMatches.map((byte) => Number.parseInt(byte, 16)));

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    toBufferSource(pubKeyBytes),
    { name: 'Ed25519' },
    false,
    ['verify'],
  );

  const isValid = await crypto.subtle.verify(
    { name: 'Ed25519' },
    cryptoKey,
    toBufferSource(signatureBytes),
    toBufferSource(paeBytes),
  );

  if (!isValid) {
    throw new Error('Cryptographic signature verification failed.');
  }
};

const validateExpiration = (exp?: string): void => {
  if (!exp) return;
  const expTime = new Date(exp).getTime();
  const clockSkewMs = 60 * 1000;
  if (Date.now() - clockSkewMs > expTime) {
    throw new Error('Token has expired.');
  }
};

export const verifyPasetoMiddleware: MiddlewareHandler<AppContext> = async (c, next) => {
  const authHeader = c.req.header('Authorization');

  if (!authHeader?.startsWith('Bearer v4.public.')) {
    return c.json(
      toProblemDetails(
        new AppError(401, 'UNAUTHORIZED', 'Missing or invalid PASETO v4 token header.'),
        c.req.path,
      ),
      401,
    );
  }

  try {
    const rawToken = authHeader.slice(7);
    const { payloadBytes, signatureBytes, paeBytes } = parseTokenParts(rawToken);

    const publicKeyHex = c.env?.ED25519_PUBLIC_KEY ?? process.env.ED25519_PUBLIC_KEY;

    // Fail closed: Never skip cryptographic verification if key is missing
    if (!publicKeyHex) {
      return c.json(
        toProblemDetails(
          new AppError(500, 'INTERNAL_SERVER_ERROR', 'Authentication service configuration error.'),
          c.req.path,
        ),
        500,
      );
    }

    await verifyEd25519(publicKeyHex, signatureBytes, paeBytes);

    const decodedText = new TextDecoder().decode(payloadBytes);
    const payload = JSON.parse(decodedText) as PasetoPayload;

    validateExpiration(payload.exp);

    c.set('auth', payload);
    await next();
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Signature verification failed.';
    return c.json(
      toProblemDetails(
        new AppError(403, 'FORBIDDEN', `PASETO verification failed: ${message}`),
        c.req.path,
      ),
      403,
    );
  }
};
