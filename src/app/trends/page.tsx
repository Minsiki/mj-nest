import { getNetWorthTrend } from '@/lib/assets/queries';
import { TrendLineChart } from './TrendLineChart';

export default async function TrendsPage() {
  const trend = await getNetWorthTrend();

  return (
    <main>
      <h1>순자산 추이</h1>
      <TrendLineChart data={trend} />
    </main>
  );
}
