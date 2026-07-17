'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { updateAssetOwner } from '@/lib/assets/actions';
import type { Owner } from '@/lib/assets/queries';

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
    <Box sx={{ width: 'fit-content' }}>
      <TextField
        select
        size="small"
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
        slotProps={{
          select: {
            sx: { fontSize: 14, fontWeight: 500, color: 'text.secondary', py: 0.5 },
          },
        }}
      >
        {owners.map((owner) => (
          <MenuItem key={owner.id} value={owner.id}>
            {owner.displayName}
          </MenuItem>
        ))}
      </TextField>
      {error && (
        <Typography variant="caption" color="error" sx={{ display: 'block', mt: 0.5 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
}
