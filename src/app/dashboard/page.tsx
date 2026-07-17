import { getNetWorthSummary } from '@/lib/assets/queries';
import type { AssetCategory } from '@/lib/validation/asset';
import { CategoryPieChart } from './CategoryPieChart';

const categoryLabels: Record<AssetCategory, string> = {
  cash: '현금',
  savings: '예적금',
  stock: '주식/펀드/ETF',
  real_estate: '부동산',
  other: '기타',
};

export default async function DashboardPage() {
  const summary = await getNetWorthSummary();

  return (
    <main>
      <h1>순자산 대시보드</h1>
      <p>총 자산: {summary.total.toLocaleString('ko-KR')}원</p>

      <section>
        <h2>카테고리별 비중</h2>
        <CategoryPieChart
          data={summary.byCategory.map((c) => ({
            name: categoryLabels[c.category],
            value: c.total,
          }))}
        />
      </section>

      <section>
        <h2>구성원별 비중</h2>
        <ul>
          {summary.byOwner.map((o) => (
            <li key={o.ownerId}>
              {o.ownerName}: {o.total.toLocaleString('ko-KR')}원
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
