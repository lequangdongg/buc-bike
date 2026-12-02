import { describe, it, expect } from 'vitest';
import { DAILY_RATE, OVER_3_DAYS_RATE, OVER_7_DAYS_RATE, OVER_10_DAYS_RATE, formatVnd } from './pricing';

describe('pricing', () => {
  it('daily tiers step down', () => {
    expect(DAILY_RATE).toBe(150000); // 1–2 days
    expect(OVER_3_DAYS_RATE).toBe(130000); // from 3 days
    expect(OVER_7_DAYS_RATE).toBe(120000);
    expect(OVER_10_DAYS_RATE).toBe(100000);
    expect(OVER_3_DAYS_RATE).toBeLessThan(DAILY_RATE);
    expect(OVER_7_DAYS_RATE).toBeLessThan(OVER_3_DAYS_RATE);
    expect(OVER_10_DAYS_RATE).toBeLessThan(OVER_7_DAYS_RATE);
  });
  it('formatVnd renders Vietnamese đồng', () => {
    expect(formatVnd(150000)).toBe('150.000 ₫');
  });
});
