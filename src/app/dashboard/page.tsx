import { getNetWorthSummary } from '@/lib/assets/queries';
import type { AssetCategory } from '@/lib/validation/asset';
import { CategoryPieChart, CHART_COLORS } from './CategoryPieChart';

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
    <main className="flex flex-1 flex-col gap-4 px-5 pt-8">
      <div>
        <p className="text-sm font-medium text-gray-500">우리 부부의 순자산</p>
        <p className="mt-2 text-[32px] font-bold tracking-tight text-gray-900">
          {summary.total.toLocaleString('ko-KR')}
          <span className="text-xl font-semibold text-gray-500">원</span>
        </p>
      </div>

      <section className="rounded-3xl bg-white p-5">
        <h2 className="text-base font-bold text-gray-900">카테고리별 비중</h2>
        {summary.byCategory.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400">등록된 자산이 없어요</p>
        ) : (
          <>
            <CategoryPieChart
              data={summary.byCategory.map((c) => ({
                name: categoryLabels[c.category],
                value: c.total,
              }))}
            />
            <ul className="mt-2 flex flex-col gap-3">
              {summary.byCategory.map((c, index) => (
                <li key={c.category} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-gray-600">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                    />
                    {categoryLabels[c.category]}
                  </span>
                  <span className="font-semibold text-gray-900">
                    {c.total.toLocaleString('ko-KR')}원
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="rounded-3xl bg-white p-5">
        <h2 className="text-base font-bold text-gray-900">구성원별 비중</h2>
        <ul className="mt-3 flex flex-col divide-y divide-gray-100">
          {summary.byOwner.map((o) => (
            <li key={o.ownerId} className="flex items-center justify-between py-3">
              <span className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-sm">
                  {o.ownerName.slice(0, 1)}
                </span>
                {o.ownerName}
              </span>
              <span className="text-sm font-semibold text-gray-900">
                {o.total.toLocaleString('ko-KR')}원
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
