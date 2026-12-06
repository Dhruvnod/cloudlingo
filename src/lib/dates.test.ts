import { describe, expect, it } from 'vitest';
import { addDays, daysBetween, lastDays, toDayKey } from './dates';

describe('dates', () => {
  it('formats local dates as YYYY-MM-DD', () => {
    expect(toDayKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('adds days across month and year ends', () => {
    expect(addDays('2026-10-31', 1)).toBe('2026-11-01');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });

  it('counts whole days between keys', () => {
    expect(daysBetween('2026-10-27', '2026-10-28')).toBe(1);
    expect(daysBetween('2026-10-28', '2026-10-27')).toBe(-1);
    expect(daysBetween('2026-12-30', '2027-01-02')).toBe(3);
  });

  it('lists the last n days ending today', () => {
    expect(lastDays('2026-10-27', 3)).toEqual(['2026-10-25', '2026-10-26', '2026-10-27']);
  });
});
