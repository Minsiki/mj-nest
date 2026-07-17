'use client';

import type { TooltipValueType } from 'recharts';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export function TrendLineChart({ data }: { data: { date: string; totalValue: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3182f6" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#3182f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#f2f4f6" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: '#8b95a1' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tickFormatter={(v: number) => v.toLocaleString('ko-KR')}
          tick={{ fontSize: 11, fill: '#8b95a1' }}
          axisLine={false}
          tickLine={false}
          width={56}
        />
        <Tooltip
          formatter={(value: TooltipValueType | undefined) => `${Number(value).toLocaleString('ko-KR')}원`}
          contentStyle={{ borderRadius: 16, border: '1px solid #f2f4f6', fontSize: 13 }}
        />
        <Area
          type="monotone"
          dataKey="totalValue"
          stroke="#3182f6"
          strokeWidth={2.5}
          fill="url(#trendFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
