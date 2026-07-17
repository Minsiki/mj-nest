'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updateAssetValue } from '@/lib/assets/actions';

export function UpdateValueForm({
  assetId,
  currentValue,
}: {
  assetId: string;
  currentValue: number;
}) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <form
      action={(formData) => {
        setError(null);
        startTransition(async () => {
          const result = await updateAssetValue(assetId, Number(formData.get('value')));
          if (!result.success) {
            setError(result.error ?? '알 수 없는 오류가 발생했습니다');
            return;
          }
          router.refresh();
        });
      }}
    >
      <label>
        새 값 (원)
        <input type="number" name="value" min="0" defaultValue={currentValue} required />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? '저장 중...' : '값 수정'}
      </button>
    </form>
  );
}
