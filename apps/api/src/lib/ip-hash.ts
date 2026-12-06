export const truncateIpSubnet = (clientIp: string): string => {
  if (clientIp.includes('.')) {
    const parts = clientIp.split('.');
    if (parts.length === 4) {
      return parts.slice(0, 3).concat('0').join('.');
    }
  }

  if (clientIp.includes(':')) {
    const parts = clientIp.split(':').filter(Boolean);
    return `${parts.slice(0, 3).join(':')}::`;
  }

  return '0.0.0.0';
};

export const hashClientIp = async (clientIp: string, secretPepper: string): Promise<string> => {
  const sanitizedIp = truncateIpSubnet(clientIp);
  const encoder = new TextEncoder();
  const data = encoder.encode(`${sanitizedIp}:${secretPepper}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);

  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 32);
};
