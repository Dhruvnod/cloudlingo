import { describe, expect, it } from 'vitest';
import { isNewer } from './update';

describe('isNewer', () => {
  it('compares major, minor and patch numerically', () => {
    expect(isNewer('v0.2.0', '0.1.0')).toBe(true);
    expect(isNewer('0.10.0', '0.9.9')).toBe(true);
    expect(isNewer('1.0.0', '0.99.99')).toBe(true);
    expect(isNewer('v0.1.1', '0.1.0')).toBe(true);
  });

  it('is false for the same or an older version', () => {
    expect(isNewer('v0.1.0', '0.1.0')).toBe(false);
    expect(isNewer('0.0.9', '0.1.0')).toBe(false);
  });

  it('ignores tags that are not plain versions', () => {
    expect(isNewer('nightly', '0.1.0')).toBe(false);
    expect(isNewer('v2.0.0-beta', '0.1.0')).toBe(false);
  });
});
