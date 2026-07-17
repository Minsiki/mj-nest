import { getNetWorthTrend } from '@/lib/assets/queries';
import { TrendLineChart } from './TrendLineChart';

export default async function TrendsPage() {
  const trend = await getNetWorthTrend();

  return (
    <main className="flex flex-1 flex-col gap-4 px-5 pt-8">
      <h1 className="text-xl font-bold text-gray-900">순자산 추이</h1>

      <section className="rounded-3xl bg-white p-5">
        {trend.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400">아직 기록된 추이가 없어요</p>
        ) : (
          <TrendLineChart data={trend} />
        )}
      </section>
    </main>
  );
}
