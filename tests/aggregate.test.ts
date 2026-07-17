import { describe, it, expect } from 'vitest';
import {
  computeTotalNetWorth,
  computeCategoryBreakdown,
  computeOwnerBreakdown,
  computeNetWorthTrend,
  type AssetRecord,
  type HistoryPoint,
} from '../src/lib/assets/aggregate';

const assets: AssetRecord[] = [
  { id: 'a1', ownerId: 'o1', ownerName: '민식', category: 'cash', currentValue: 1000 },
  { id: 'a2', ownerId: 'o1', ownerName: '민식', category: 'stock', currentValue: 500 },
  { id: 'a3', ownerId: 'o2', ownerName: '지은', category: 'savings', currentValue: 2000 },
];

describe('computeTotalNetWorth', () => {
  it('모든 자산 값의 합을 반환한다', () => {
    expect(computeTotalNetWorth(assets)).toBe(3500);
  });

  it('자산이 없으면 0을 반환한다', () => {
    expect(computeTotalNetWorth([])).toBe(0);
  });
});

describe('computeCategoryBreakdown', () => {
  it('카테고리별로 값을 합산한다', () => {
    const result = computeCategoryBreakdown(assets);
    expect(result).toEqual(
      expect.arrayContaining([
        { category: 'cash', total: 1000 },
        { category: 'stock', total: 500 },
        { category: 'savings', total: 2000 },
      ])
    );
  });
});

describe('computeOwnerBreakdown', () => {
  it('소유자별로 값을 합산한다', () => {
    const result = computeOwnerBreakdown(assets);
    expect(result).toEqual(
      expect.arrayContaining([
        { ownerId: 'o1', ownerName: '민식', total: 1500 },
        { ownerId: 'o2', ownerName: '지은', total: 2000 },
      ])
    );
  });
});

describe('computeNetWorthTrend', () => {
  it('날짜별로 각 자산의 최신 값을 합산한다', () => {
    const history: HistoryPoint[] = [
      { assetId: 'a1', value: 1000, recordedAt: '2026-01-01T00:00:00.000Z' },
      { assetId: 'a2', value: 500, recordedAt: '2026-01-01T00:00:00.000Z' },
      { assetId: 'a1', value: 1200, recordedAt: '2026-02-01T00:00:00.000Z' },
    ];

    const result = computeNetWorthTrend(history);

    expect(result).toEqual([
      { date: '2026-01-01', totalValue: 1500 },
      { date: '2026-02-01', totalValue: 1700 },
    ]);
  });

  it('히스토리가 없으면 빈 배열을 반환한다', () => {
    expect(computeNetWorthTrend([])).toEqual([]);
  });

  it('특정 자산이 나중에 등장하면 그 이전 버킷에서는 제외된다', () => {
    const history: HistoryPoint[] = [
      { assetId: 'a1', value: 1000, recordedAt: '2026-01-01T00:00:00.000Z' },
      { assetId: 'a2', value: 500, recordedAt: '2026-01-01T00:00:00.000Z' },
      { assetId: 'a3', value: 300, recordedAt: '2026-02-01T00:00:00.000Z' },
    ];

    const result = computeNetWorthTrend(history);

    expect(result).toEqual([
      { date: '2026-01-01', totalValue: 1500 },
      { date: '2026-02-01', totalValue: 1800 },
    ]);
  });
});
