import { describe, it, expect } from 'vitest';
import {
  performCreateAsset,
  performUpdateAssetValue,
  performUpdateAssetOwner,
  performDeleteAsset,
} from '../src/lib/assets/actions';
import type { AssetsRepository } from '../src/lib/assets/repository';

function createFakeRepo(overrides: Partial<AssetsRepository> = {}) {
  const calls = {
    insertAsset: [] as unknown[],
    insertHistory: [] as unknown[],
    updateAssetValue: [] as unknown[],
    updateAssetOwner: [] as unknown[],
    deleteAsset: [] as unknown[],
  };

  const repo: AssetsRepository = {
    insertAsset: async (input) => {
      calls.insertAsset.push(input);
      return { id: 'asset-1' };
    },
    insertHistory: async (assetId, value) => {
      calls.insertHistory.push({ assetId, value });
      return null;
    },
    updateAssetValue: async (assetId, value) => {
      calls.updateAssetValue.push({ assetId, value });
      return null;
    },
    updateAssetOwner: async (assetId, ownerId) => {
      calls.updateAssetOwner.push({ assetId, ownerId });
      return null;
    },
    deleteAsset: async (assetId) => {
      calls.deleteAsset.push({ assetId });
      return null;
    },
    ...overrides,
  };

  return { repo, calls };
}

describe('performCreateAsset', () => {
  it('자산 생성 시 assets와 asset_value_history에 모두 기록한다', async () => {
    const { repo, calls } = createFakeRepo();

    const result = await performCreateAsset(repo, {
      name: '주택청약',
      category: 'savings',
      currentValue: 1000000,
      currency: 'KRW',
      ownerId: '11111111-1111-4111-8111-111111111111',
    });

    expect(result.success).toBe(true);
    expect(calls.insertAsset).toHaveLength(1);
    expect(calls.insertHistory).toEqual([{ assetId: 'asset-1', value: 1000000 }]);
  });

  it('입력값이 유효하지 않으면 repository를 호출하지 않는다', async () => {
    const { repo, calls } = createFakeRepo();

    const result = await performCreateAsset(repo, {
      name: '',
      category: 'savings',
      currentValue: 1000000,
      currency: 'KRW',
      ownerId: '11111111-1111-1111-1111-111111111111',
    });

    expect(result.success).toBe(false);
    expect(calls.insertAsset).toHaveLength(0);
  });
});

describe('performUpdateAssetValue', () => {
  it('값 수정 시 assets를 업데이트하고 history에 새 값을 기록한다', async () => {
    const { repo, calls } = createFakeRepo();

    const result = await performUpdateAssetValue(repo, 'asset-1', 2000000);

    expect(result.success).toBe(true);
    expect(calls.updateAssetValue).toEqual([{ assetId: 'asset-1', value: 2000000 }]);
    expect(calls.insertHistory).toEqual([{ assetId: 'asset-1', value: 2000000 }]);
  });

  it('음수 값이면 실패하고 아무 것도 기록하지 않는다', async () => {
    const { repo, calls } = createFakeRepo();

    const result = await performUpdateAssetValue(repo, 'asset-1', -5);

    expect(result.success).toBe(false);
    expect(calls.updateAssetValue).toHaveLength(0);
    expect(calls.insertHistory).toHaveLength(0);
  });
});

describe('performUpdateAssetOwner', () => {
  it('소유자를 변경한다', async () => {
    const { repo, calls } = createFakeRepo();

    const result = await performUpdateAssetOwner(
      repo,
      'asset-1',
      '11111111-1111-4111-8111-111111111111'
    );

    expect(result.success).toBe(true);
    expect(calls.updateAssetOwner).toEqual([
      { assetId: 'asset-1', ownerId: '11111111-1111-4111-8111-111111111111' },
    ]);
  });

  it('유효하지 않은 UUID면 실패하고 repository를 호출하지 않는다', async () => {
    const { repo, calls } = createFakeRepo();

    const result = await performUpdateAssetOwner(repo, 'asset-1', 'not-a-uuid');

    expect(result.success).toBe(false);
    expect(calls.updateAssetOwner).toHaveLength(0);
  });
});

describe('performDeleteAsset', () => {
  it('자산을 삭제하고 이력에 0원을 기록한다', async () => {
    const { repo, calls } = createFakeRepo();

    const result = await performDeleteAsset(repo, 'asset-1');

    expect(result.success).toBe(true);
    expect(calls.insertHistory).toEqual([{ assetId: 'asset-1', value: 0 }]);
  });
});
