'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updateAssetValue } from '@/lib/assets/actions';
import { formatNumberInput, parseNumberInput } from '@/lib/format';

export function UpdateValueForm({
  assetId,
  currentValue,
}: {
  assetId: string;
  currentValue: number;
}) {
  const [error, setError] = useState<string | null>(null);
  const [displayValue, setDisplayValue] = useState(currentValue.toLocaleString('ko-KR'));
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <form
      action={(formData) => {
        setError(null);
        startTransition(async () => {
          const result = await updateAssetValue(
            assetId,
            parseNumberInput(String(formData.get('value') ?? ''))
          );
          if (!result.success) {
            setError(result.error ?? '알 수 없는 오류가 발생했습니다');
            return;
          }
          router.refresh();
        });
      }}
      className="mt-3 flex flex-wrap items-center gap-2"
    >
      <input
        type="text"
        inputMode="numeric"
        name="value"
        required
        value={displayValue}
        onChange={(e) => setDisplayValue(formatNumberInput(e.target.value))}
        className="flex-1 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-blue-500"
      />
      <button
        type="submit"
        disabled={isPending}
        className="rounded-2xl bg-blue-500 px-5 py-3 text-sm font-bold text-white transition-colors active:bg-blue-600 disabled:opacity-50"
      >
        {isPending ? '저장 중' : '수정'}
      </button>
      {error && (
        <p role="alert" className="mt-1 w-full basis-full text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </form>
  );
}
