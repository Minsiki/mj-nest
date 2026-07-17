'use client';

import type { TooltipValueType } from 'recharts';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

export const CHART_COLORS = ['#3182f6', '#00c896', '#ffb800', '#f04452', '#8b95a1'];

export function CategoryPieChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={2}
          stroke="none"
        >
          {data.map((_, index) => (
            <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value: TooltipValueType | undefined) => `${Number(value).toLocaleString('ko-KR')}원`}
          contentStyle={{ borderRadius: 16, border: '1px solid #f2f4f6', fontSize: 13 }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
