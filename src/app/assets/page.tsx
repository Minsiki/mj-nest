import Link from 'next/link';
import { listAssets, listOwners } from '@/lib/assets/queries';
import type { AssetCategory } from '@/lib/validation/asset';
import { NewAssetForm } from './NewAssetForm';

const categoryMeta: Record<AssetCategory, { label: string; icon: string }> = {
  cash: { label: '현금', icon: '💵' },
  savings: { label: '예적금', icon: '🏦' },
  stock: { label: '주식/펀드/ETF', icon: '📊' },
  real_estate: { label: '부동산', icon: '🏠' },
  other: { label: '기타', icon: '📦' },
};

export default async function AssetsPage() {
  const [assets, owners] = await Promise.all([listAssets(), listOwners()]);

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-8">
      <h1 className="text-xl font-bold text-gray-900">자산 목록</h1>

      <section className="rounded-3xl bg-white p-2">
        {assets.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400">등록된 자산이 없어요</p>
        ) : (
          <ul className="flex flex-col divide-y divide-gray-100">
            {assets.map((asset) => (
              <li key={asset.id}>
                <Link
                  href={`/assets/${asset.id}`}
                  className="flex items-center justify-between gap-3 rounded-2xl px-3 py-3.5 transition-colors active:bg-gray-50"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-100 text-lg">
                      {categoryMeta[asset.category].icon}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold text-gray-900">{asset.name}</span>
                      <span className="text-xs text-gray-500">
                        {categoryMeta[asset.category].label} · {asset.ownerName}
                      </span>
                    </span>
                  </span>
                  <span className="text-sm font-bold text-gray-900">
                    {asset.currentValue.toLocaleString('ko-KR')}원
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-3xl bg-white p-5">
        <h2 className="text-base font-bold text-gray-900">새 자산 등록</h2>
        <NewAssetForm owners={owners} />
      </section>
    </main>
  );
}
