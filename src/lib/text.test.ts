import { describe, expect, it } from 'vitest';
import { plural } from './text';

describe('plural', () => {
  it('uses the singular only for one', () => {
    expect(plural(1, 'card')).toBe('1 card');
    expect(plural(0, 'card')).toBe('0 cards');
    expect(plural(3, 'card')).toBe('3 cards');
    expect(plural(2, 'day', 'days')).toBe('2 days');
  });
});
