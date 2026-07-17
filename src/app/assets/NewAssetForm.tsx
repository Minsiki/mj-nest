'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createAsset } from '@/lib/assets/actions';
import type { Owner } from '@/lib/assets/queries';
import { formatNumberInput, parseNumberInput } from '@/lib/format';

const categoryOptions = [
  { value: 'cash', label: '현금' },
  { value: 'savings', label: '예적금' },
  { value: 'stock', label: '주식/펀드/ETF' },
  { value: 'real_estate', label: '부동산' },
  { value: 'other', label: '기타' },
] as const;

const inputClass =
  'rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500';

export function NewAssetForm({ owners }: { owners: Owner[] }) {
  const [error, setError] = useState<string | null>(null);
  const [displayValue, setDisplayValue] = useState('');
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
            currentValue: parseNumberInput(String(formData.get('currentValue') ?? '')),
            currency: 'KRW',
            ownerId: String(formData.get('ownerId') ?? ''),
            notes: String(formData.get('notes') ?? '') || undefined,
          });

          if (!result.success) {
            setError(result.error ?? '알 수 없는 오류가 발생했습니다');
            return;
          }

          setDisplayValue('');
          router.refresh();
        });
      }}
      className="mt-4 flex flex-col gap-3"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-xs font-medium text-gray-500">
          이름
        </label>
        <input id="name" type="text" name="name" required className={inputClass} placeholder="예: 주택청약" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="category" className="text-xs font-medium text-gray-500">
          카테고리
        </label>
        <select id="category" name="category" required className={inputClass}>
          {categoryOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="currentValue" className="text-xs font-medium text-gray-500">
          현재 값 (원)
        </label>
        <input
          id="currentValue"
          type="text"
          inputMode="numeric"
          name="currentValue"
          required
          value={displayValue}
          onChange={(e) => setDisplayValue(formatNumberInput(e.target.value))}
          className={inputClass}
          placeholder="0"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="ownerId" className="text-xs font-medium text-gray-500">
          소유자
        </label>
        <select id="ownerId" name="ownerId" required className={inputClass}>
          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.displayName}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="notes" className="text-xs font-medium text-gray-500">
          메모
        </label>
        <input id="notes" type="text" name="notes" className={inputClass} placeholder="선택 사항" />
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-500">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 rounded-2xl bg-blue-500 py-3.5 text-sm font-bold text-white transition-colors active:bg-blue-600 disabled:opacity-50"
      >
        {isPending ? '저장 중...' : '등록하기'}
      </button>
    </form>
  );
}
