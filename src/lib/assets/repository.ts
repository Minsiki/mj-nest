import { createClient } from '@/lib/supabase/server';
import type { AssetCategory } from '@/lib/validation/asset';

export interface AssetsRepository {
  insertAsset(input: {
    ownerId: string;
    category: AssetCategory;
    name: string;
    currentValue: number;
    currency: string;
    notes: string | null;
  }): Promise<{ id: string } | { error: string }>;

  insertHistory(assetId: string, value: number): Promise<{ error: string } | null>;

  updateAssetValue(assetId: string, value: number): Promise<{ error: string } | null>;

  updateAssetOwner(assetId: string, ownerId: string): Promise<{ error: string } | null>;

  deleteAsset(assetId: string): Promise<{ error: string } | null>;
}

export function createSupabaseAssetsRepository(): AssetsRepository {
  return {
    async insertAsset(input) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from('assets')
        .insert({
          owner_id: input.ownerId,
          category: input.category,
          name: input.name,
          current_value: input.currentValue,
          currency: input.currency,
          notes: input.notes,
        })
        .select('id')
        .single();

      if (error) return { error: error.message };
      return { id: data.id as string };
    },

    async insertHistory(assetId, value) {
      const supabase = await createClient();
      const { error } = await supabase
        .from('asset_value_history')
        .insert({ asset_id: assetId, value });
      return error ? { error: error.message } : null;
    },

    async updateAssetValue(assetId, value) {
      const supabase = await createClient();
      const { error } = await supabase
        .from('assets')
        .update({ current_value: value, updated_at: new Date().toISOString() })
        .eq('id', assetId);
      return error ? { error: error.message } : null;
    },

    async updateAssetOwner(assetId, ownerId) {
      const supabase = await createClient();
      const { error } = await supabase
        .from('assets')
        .update({ owner_id: ownerId, updated_at: new Date().toISOString() })
        .eq('id', assetId);
      return error ? { error: error.message } : null;
    },

    async deleteAsset(assetId) {
      const supabase = await createClient();
      const { error } = await supabase
        .from('assets')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', assetId);
      return error ? { error: error.message } : null;
    },
  };
}
