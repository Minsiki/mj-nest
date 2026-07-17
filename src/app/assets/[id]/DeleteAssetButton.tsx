'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deleteAsset } from '@/lib/assets/actions';

export function DeleteAssetButton({ assetId }: { assetId: string }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        if (!confirm('이 자산을 삭제할까요?')) return;
        startTransition(async () => {
          await deleteAsset(assetId);
          router.push('/assets');
        });
      }}
    >
      삭제
    </button>
  );
}
