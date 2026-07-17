'use client';

import type { TooltipValueType } from 'recharts';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#4f46e5', '#059669', '#d97706', '#dc2626', '#6b7280'];

export function CategoryPieChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={100} label>
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value: TooltipValueType | undefined) => `${Number(value).toLocaleString('ko-KR')}원`} />
      </PieChart>
    </ResponsiveContainer>
  );
}
