'use client';

import type { TooltipValueType } from 'recharts';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function TrendLineChart({ data }: { data: { date: string; totalValue: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="date" />
        <YAxis tickFormatter={(v: number) => v.toLocaleString('ko-KR')} />
        <Tooltip formatter={(value: TooltipValueType | undefined) => `${Number(value).toLocaleString('ko-KR')}원`} />
        <Line type="monotone" dataKey="totalValue" stroke="#4f46e5" />
      </LineChart>
    </ResponsiveContainer>
  );
}
