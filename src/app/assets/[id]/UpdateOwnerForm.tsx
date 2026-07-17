'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updateAssetOwner } from '@/lib/assets/actions';
import type { Owner } from '@/lib/assets/queries';

export function UpdateOwnerForm({
  assetId,
  ownerId,
  ownerName,
  owners,
}: {
  assetId: string;
  ownerId: string;
  ownerName: string;
  owners: Owner[];
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  if (!isEditing) {
    return (
      <button
        type="button"
        onClick={() => setIsEditing(true)}
        className="flex items-center gap-1 text-sm font-medium text-gray-500 active:text-gray-700"
      >
        {ownerName}
        <span className="text-xs text-gray-400">✎</span>
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <select
        autoFocus
        defaultValue={ownerId}
        disabled={isPending}
        onBlur={() => setIsEditing(false)}
        onChange={(e) => {
          setError(null);
          const newOwnerId = e.target.value;
          startTransition(async () => {
            const result = await updateAssetOwner(assetId, newOwnerId);
            if (!result.success) {
              setError(result.error ?? '알 수 없는 오류가 발생했습니다');
              return;
            }
            setIsEditing(false);
            router.refresh();
          });
        }}
        className="rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-900 outline-none focus:border-blue-500"
      >
        {owners.map((owner) => (
          <option key={owner.id} value={owner.id}>
            {owner.displayName}
          </option>
        ))}
      </select>
      {error && <p role="alert" className="text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}
