'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updateAssetOwner } from '@/lib/assets/actions';
import type { Owner } from '@/lib/assets/queries';
import { Select } from '../../ui/Select';

export function UpdateOwnerForm({
  assetId,
  ownerId,
  owners,
}: {
  assetId: string;
  ownerId: string;
  owners: Owner[];
}) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <div className="flex w-fit flex-col gap-1">
      <span className="text-xs font-medium text-gray-400">소유자</span>
      <Select
        defaultValue={ownerId}
        disabled={isPending}
        onChange={(e) => {
          setError(null);
          const newOwnerId = e.target.value;
          startTransition(async () => {
            const result = await updateAssetOwner(assetId, newOwnerId);
            if (!result.success) {
              setError(result.error ?? '알 수 없는 오류가 발생했습니다');
              return;
            }
            router.refresh();
          });
        }}
        className="!py-2 !text-sm !font-medium !text-gray-500"
      >
        {owners.map((owner) => (
          <option key={owner.id} value={owner.id}>
            {owner.displayName}
          </option>
        ))}
      </Select>
      {error && <p role="alert" className="text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}
