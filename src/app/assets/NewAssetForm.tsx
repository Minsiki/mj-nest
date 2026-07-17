'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createAsset } from '@/lib/assets/actions';
import type { Owner } from '@/lib/assets/queries';

const categoryOptions = [
  { value: 'cash', label: '현금' },
  { value: 'savings', label: '예적금' },
  { value: 'stock', label: '주식/펀드/ETF' },
  { value: 'real_estate', label: '부동산' },
  { value: 'other', label: '기타' },
] as const;

export function NewAssetForm({ owners }: { owners: Owner[] }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <form
      action={(formData) => {
        setError(null);
        startTransition(async () => {
          const result = await createAsset({
            name: String(formData.get('name') ?? ''),
            category: formData.get('category') as (typeof categoryOptions)[number]['value'],
            currentValue: Number(formData.get('currentValue')),
            currency: 'KRW',
            ownerId: String(formData.get('ownerId') ?? ''),
            notes: String(formData.get('notes') ?? '') || undefined,
          });

          if (!result.success) {
            setError(result.error ?? '알 수 없는 오류가 발생했습니다');
            return;
          }

          router.refresh();
        });
      }}
    >
      <label>
        이름
        <input type="text" name="name" required />
      </label>
      <label>
        카테고리
        <select name="category" required>
          {categoryOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        현재 값 (원)
        <input type="number" name="currentValue" min="0" required />
      </label>
      <label>
        소유자
        <select name="ownerId" required>
          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.displayName}
            </option>
          ))}
        </select>
      </label>
      <label>
        메모
        <input type="text" name="notes" />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? '저장 중...' : '등록'}
      </button>
    </form>
  );
}
