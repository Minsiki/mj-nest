import type { AssetCategory } from '@/lib/validation/asset';

export interface AssetRecord {
  id: string;
  ownerId: string;
  ownerName: string;
  category: AssetCategory;
  currentValue: number;
}

export interface CategoryBreakdown {
  category: AssetCategory;
  total: number;
}

export interface OwnerBreakdown {
  ownerId: string;
  ownerName: string;
  total: number;
}

export interface HistoryPoint {
  assetId: string;
  value: number;
  recordedAt: string;
}

export interface TrendPoint {
  date: string;
  totalValue: number;
}

export function computeTotalNetWorth(assets: AssetRecord[]): number {
  return assets.reduce((sum, asset) => sum + asset.currentValue, 0);
}

export function computeCategoryBreakdown(assets: AssetRecord[]): CategoryBreakdown[] {
  const totals = new Map<AssetCategory, number>();
  for (const asset of assets) {
    totals.set(asset.category, (totals.get(asset.category) ?? 0) + asset.currentValue);
  }
  return Array.from(totals.entries()).map(([category, total]) => ({ category, total }));
}

export function computeOwnerBreakdown(assets: AssetRecord[]): OwnerBreakdown[] {
  const totals = new Map<string, { ownerName: string; total: number }>();
  for (const asset of assets) {
    const existing = totals.get(asset.ownerId);
    if (existing) {
      existing.total += asset.currentValue;
    } else {
      totals.set(asset.ownerId, { ownerName: asset.ownerName, total: asset.currentValue });
    }
  }
  return Array.from(totals.entries()).map(([ownerId, { ownerName, total }]) => ({
    ownerId,
    ownerName,
    total,
  }));
}

function toDayBucket(iso: string): string {
  return iso.slice(0, 10);
}

export function computeNetWorthTrend(history: HistoryPoint[]): TrendPoint[] {
  const byAsset = new Map<string, HistoryPoint[]>();
  for (const point of history) {
    const list = byAsset.get(point.assetId) ?? [];
    list.push(point);
    byAsset.set(point.assetId, list);
  }
  for (const list of byAsset.values()) {
    list.sort((a, b) => a.recordedAt.localeCompare(b.recordedAt));
  }

  const allBuckets = Array.from(new Set(history.map((h) => toDayBucket(h.recordedAt)))).sort();

  return allBuckets.map((bucket) => {
    let totalValue = 0;
    for (const points of byAsset.values()) {
      const applicable = points.filter((p) => toDayBucket(p.recordedAt) <= bucket);
      if (applicable.length > 0) {
        totalValue += applicable[applicable.length - 1].value;
      }
    }
    return { date: bucket, totalValue };
  });
}
