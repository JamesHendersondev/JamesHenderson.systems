import { describe, expect, it } from 'vitest';
import { hashClientIp, truncateIpSubnet } from './ip-hash';

describe('IP Subnet Truncation & Hashing', () => {
  it('truncates IPv4 addresses to /24 and IPv6 addresses to /48', () => {
    expect(truncateIpSubnet('203.0.113.42')).toBe('203.0.113.0');
    expect(truncateIpSubnet('2001:db8:85a3:8d3:1319:8a2e:370:7348')).toBe('2001:db8:85a3::');
  });

  it('produces identical hashes for different hosts within the same /24 subnet', async () => {
    const pepper = 'test-pepper-secret';
    const hashA = await hashClientIp('198.51.100.12', pepper);
    const hashB = await hashClientIp('198.51.100.250', pepper);
    const hashOther = await hashClientIp('198.51.101.12', pepper);

    expect(hashA).toBe(hashB);
    expect(hashA).not.toBe(hashOther);
    expect(hashA).toHaveLength(32);
  });
});
