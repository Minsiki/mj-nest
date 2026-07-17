'use server';

import { revalidatePath } from 'next/cache';
import { assetInputSchema, type AssetInput } from '@/lib/validation/asset';
import { createSupabaseAssetsRepository, type AssetsRepository } from './repository';
import { createClient } from '@/lib/supabase/server';

export interface ActionResult {
  success: boolean;
  error?: string;
}

export async function performCreateAsset(
  repo: AssetsRepository,
  input: AssetInput
): Promise<ActionResult> {
  const parsed = assetInputSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const created = await repo.insertAsset({
    ownerId: parsed.data.ownerId,
    category: parsed.data.category,
    name: parsed.data.name,
    currentValue: parsed.data.currentValue,
    currency: parsed.data.currency,
    notes: parsed.data.notes ?? null,
  });

  if ('error' in created) {
    return { success: false, error: created.error };
  }

  const historyResult = await repo.insertHistory(created.id, parsed.data.currentValue);
  if (historyResult) {
    return { success: false, error: historyResult.error };
  }

  return { success: true };
}

export async function performUpdateAssetValue(
  repo: AssetsRepository,
  assetId: string,
  newValue: number
): Promise<ActionResult> {
  const parsedValue = assetInputSchema.shape.currentValue.safeParse(newValue);
  if (!parsedValue.success) {
    return { success: false, error: parsedValue.error.issues[0].message };
  }

  const updateResult = await repo.updateAssetValue(assetId, parsedValue.data);
  if (updateResult) {
    return { success: false, error: updateResult.error };
  }

  const historyResult = await repo.insertHistory(assetId, parsedValue.data);
  if (historyResult) {
    return { success: false, error: historyResult.error };
  }

  return { success: true };
}

export async function performUpdateAssetOwner(
  repo: AssetsRepository,
  assetId: string,
  ownerId: string
): Promise<ActionResult> {
  const parsedOwnerId = assetInputSchema.shape.ownerId.safeParse(ownerId);
  if (!parsedOwnerId.success) {
    return { success: false, error: parsedOwnerId.error.issues[0].message };
  }

  const result = await repo.updateAssetOwner(assetId, parsedOwnerId.data);
  if (result) {
    return { success: false, error: result.error };
  }

  return { success: true };
}

export async function performDeleteAsset(
  repo: AssetsRepository,
  assetId: string
): Promise<ActionResult> {
  const result = await repo.deleteAsset(assetId);
  if (result) {
    return { success: false, error: result.error };
  }

  const historyResult = await repo.insertHistory(assetId, 0);
  if (historyResult) {
    return { success: false, error: historyResult.error };
  }

  return { success: true };
}

export async function createAsset(input: AssetInput): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: '인증이 필요합니다' };
  }

  const result = await performCreateAsset(createSupabaseAssetsRepository(), input);
  if (result.success) {
    revalidatePath('/assets');
    revalidatePath('/dashboard');
    revalidatePath('/trends');
  }
  return result;
}

export async function updateAssetValue(assetId: string, newValue: number): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: '인증이 필요합니다' };
  }

  const result = await performUpdateAssetValue(
    createSupabaseAssetsRepository(),
    assetId,
    newValue
  );
  if (result.success) {
    revalidatePath('/assets');
    revalidatePath(`/assets/${assetId}`);
    revalidatePath('/dashboard');
    revalidatePath('/trends');
  }
  return result;
}

export async function updateAssetOwner(assetId: string, ownerId: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: '인증이 필요합니다' };
  }

  const result = await performUpdateAssetOwner(createSupabaseAssetsRepository(), assetId, ownerId);
  if (result.success) {
    revalidatePath('/assets');
    revalidatePath(`/assets/${assetId}`);
    revalidatePath('/dashboard');
  }
  return result;
}

export async function deleteAsset(assetId: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: '인증이 필요합니다' };
  }

  const result = await performDeleteAsset(createSupabaseAssetsRepository(), assetId);
  if (result.success) {
    revalidatePath('/assets');
    revalidatePath('/dashboard');
    revalidatePath('/trends');
  }
  return result;
}
