import { describe, it, expect } from 'vitest';
import { formatNumberInput, parseNumberInput } from '../src/lib/format';

describe('formatNumberInput', () => {
  it('3자리마다 콤마를 찍는다', () => {
    expect(formatNumberInput('1000000')).toBe('1,000,000');
  });

  it('숫자가 아닌 문자를 제거한다', () => {
    expect(formatNumberInput('1,0a0b0')).toBe('1,000');
  });

  it('빈 입력이면 빈 문자열을 반환한다', () => {
    expect(formatNumberInput('')).toBe('');
  });
});

describe('parseNumberInput', () => {
  it('콤마가 포함된 문자열을 숫자로 변환한다', () => {
    expect(parseNumberInput('1,000,000')).toBe(1000000);
  });

  it('빈 입력이면 0을 반환한다', () => {
    expect(parseNumberInput('')).toBe(0);
  });
});
