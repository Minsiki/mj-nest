import { describe, it, expect } from 'vitest';
import { assetInputSchema } from '../src/lib/validation/asset';

describe('assetInputSchema', () => {
  it('유효한 입력을 통과시킨다', () => {
    const result = assetInputSchema.safeParse({
      name: '주택청약',
      category: 'savings',
      currentValue: 1000000,
      currency: 'KRW',
      ownerId: '11111111-1111-4111-8111-111111111111',
    });

    expect(result.success).toBe(true);
  });

  it('이름이 비어있으면 실패한다', () => {
    const result = assetInputSchema.safeParse({
      name: '',
      category: 'savings',
      currentValue: 1000000,
      currency: 'KRW',
      ownerId: '11111111-1111-4111-8111-111111111111',
    });

    expect(result.success).toBe(false);
  });

  it('값이 음수면 실패한다', () => {
    const result = assetInputSchema.safeParse({
      name: '주택청약',
      category: 'savings',
      currentValue: -1,
      currency: 'KRW',
      ownerId: '11111111-1111-4111-8111-111111111111',
    });

    expect(result.success).toBe(false);
  });
});
