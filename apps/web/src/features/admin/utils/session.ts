const SESSION_MAX_AGE_MS = 60 * 60 * 24 * 1000;

export const COOKIE_NAME = 'james_operator_session';

export const signSessionToken = async (secret: string): Promise<string> => {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const timestamp = Date.now().toString();
  const data = encoder.encode(`authenticated:${timestamp}`);
  const signature = await crypto.subtle.sign('HMAC', key, data);
  const sigHex = Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  const dataHex = Array.from(data)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${dataHex}.${sigHex}`;
};

export const verifySessionToken = async (token: string, secret: string): Promise<boolean> => {
  try {
    const [dataHex, sigHex] = token.split('.');
    if (!dataHex || !sigHex) return false;

    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify'],
    );

    const dataBytesMatches = dataHex.match(/.{1,2}/g) ?? [];
    const dataBytes = new Uint8Array(dataBytesMatches.map((byte) => Number.parseInt(byte, 16)));

    const sigBytesMatches = sigHex.match(/.{1,2}/g) ?? [];
    const sigBytes = new Uint8Array(sigBytesMatches.map((byte) => Number.parseInt(byte, 16)));

    const isValidSig = await crypto.subtle.verify('HMAC', key, sigBytes, dataBytes);
    if (!isValidSig) return false;

    const decoded = new TextDecoder().decode(dataBytes);
    if (!decoded.startsWith('authenticated:')) return false;

    const issuedAt = Number.parseInt(decoded.slice('authenticated:'.length), 10);
    if (Number.isNaN(issuedAt)) return false;

    const now = Date.now();
    if (now - issuedAt > SESSION_MAX_AGE_MS || issuedAt > now + 60_000) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
};
