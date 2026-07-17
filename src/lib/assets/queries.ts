import { createClient } from '@/lib/supabase/server';
import type { AssetCategory } from '@/lib/validation/asset';
import {
  computeCategoryBreakdown,
  computeOwnerBreakdown,
  computeTotalNetWorth,
  computeNetWorthTrend,
  type AssetRecord,
  type HistoryPoint,
  type CategoryBreakdown,
  type OwnerBreakdown,
  type TrendPoint,
} from './aggregate';

export interface Owner {
  id: string;
  displayName: string;
}

export async function listOwners(): Promise<Owner[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from('profiles').select('id, display_name');
  if (error) throw error;
  return data.map((row) => ({ id: row.id as string, displayName: row.display_name as string }));
}

interface AssetRow {
  id: string;
  owner_id: string;
  category: AssetCategory;
  name: string;
  current_value: number;
  currency: string;
  notes: string | null;
  updated_at: string;
  profiles: { display_name: string } | null;
}

export interface AssetListItem {
  id: string;
  ownerId: string;
  ownerName: string;
  category: AssetCategory;
  name: string;
  currentValue: number;
  currency: string;
  notes: string | null;
  updatedAt: string;
}

function toAssetListItem(row: AssetRow): AssetListItem {
  return {
    id: row.id,
    ownerId: row.owner_id,
    ownerName: row.profiles?.display_name ?? '알 수 없음',
    category: row.category,
    name: row.name,
    currentValue: row.current_value,
    currency: row.currency,
    notes: row.notes,
    updatedAt: row.updated_at,
  };
}

const ASSET_SELECT =
  'id, owner_id, category, name, current_value, currency, notes, updated_at, profiles(display_name)';

export async function listAssets(): Promise<AssetListItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('assets')
    .select(ASSET_SELECT)
    .is('deleted_at', null)
    .order('updated_at', { ascending: false })
    .returns<AssetRow[]>();

  if (error) throw error;
  return data.map(toAssetListItem);
}

export async function getAssetById(id: string): Promise<AssetListItem | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('assets')
    .select(ASSET_SELECT)
    .eq('id', id)
    .is('deleted_at', null)
    .maybeSingle()
    .returns<AssetRow | null>();

  if (error) throw error;
  return data ? toAssetListItem(data) : null;
}

export async function getAssetHistory(assetId: string): Promise<HistoryPoint[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('asset_value_history')
    .select('asset_id, value, recorded_at')
    .eq('asset_id', assetId)
    .order('recorded_at', { ascending: true });

  if (error) throw error;
  return data.map((row) => ({
    assetId: row.asset_id as string,
    value: row.value as number,
    recordedAt: row.recorded_at as string,
  }));
}

export interface NetWorthSummary {
  total: number;
  byCategory: CategoryBreakdown[];
  byOwner: OwnerBreakdown[];
}

export async function getNetWorthSummary(): Promise<NetWorthSummary> {
  const assets = await listAssets();
  const records: AssetRecord[] = assets.map((a) => ({
    id: a.id,
    ownerId: a.ownerId,
    ownerName: a.ownerName,
    category: a.category,
    currentValue: a.currentValue,
  }));

  return {
    total: computeTotalNetWorth(records),
    byCategory: computeCategoryBreakdown(records),
    byOwner: computeOwnerBreakdown(records),
  };
}

export async function getNetWorthTrend(): Promise<TrendPoint[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('asset_value_history')
    .select('asset_id, value, recorded_at')
    .order('recorded_at', { ascending: true });

  if (error) throw error;
  const history: HistoryPoint[] = data.map((row) => ({
    assetId: row.asset_id as string,
    value: row.value as number,
    recordedAt: row.recorded_at as string,
  }));

  return computeNetWorthTrend(history);
}
