'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deleteAsset } from '@/lib/assets/actions';

export function DeleteAssetButton({ assetId }: { assetId: string }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <div className="pb-4">
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          if (!confirm('이 자산을 삭제할까요?')) return;
          setError(null);
          startTransition(async () => {
            const result = await deleteAsset(assetId);
            if (!result.success) {
              setError(result.error ?? '삭제에 실패했어요');
              return;
            }
            router.push('/assets');
          });
        }}
        className="w-full rounded-2xl py-3.5 text-sm font-semibold text-red-500 transition-colors active:bg-red-500/10 disabled:opacity-50"
      >
        {isPending ? '삭제 중...' : '자산 삭제'}
      </button>
      {error && (
        <p role="alert" className="mt-1 text-center text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
