import Link from 'next/link';
import { listAssets, listOwners } from '@/lib/assets/queries';
import type { AssetCategory } from '@/lib/validation/asset';
import { NewAssetForm } from './NewAssetForm';

const categoryLabels: Record<AssetCategory, string> = {
  cash: '현금',
  savings: '예적금',
  stock: '주식/펀드/ETF',
  real_estate: '부동산',
  other: '기타',
};

export default async function AssetsPage() {
  const [assets, owners] = await Promise.all([listAssets(), listOwners()]);

  return (
    <main>
      <h1>자산 목록</h1>
      <table>
        <thead>
          <tr>
            <th>이름</th>
            <th>카테고리</th>
            <th>소유자</th>
            <th>현재 값</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td>
                <Link href={`/assets/${asset.id}`}>{asset.name}</Link>
              </td>
              <td>{categoryLabels[asset.category]}</td>
              <td>{asset.ownerName}</td>
              <td>{asset.currentValue.toLocaleString('ko-KR')}원</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>새 자산 등록</h2>
      <NewAssetForm owners={owners} />
    </main>
  );
}
