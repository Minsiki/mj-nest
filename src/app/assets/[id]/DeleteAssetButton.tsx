'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { deleteAsset } from '@/lib/assets/actions';

export function DeleteAssetButton({ assetId }: { assetId: string }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <Box sx={{ pb: 2 }}>
      <Button
        fullWidth
        color="error"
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
      >
        {isPending ? '삭제 중...' : '자산 삭제'}
      </Button>
      {error && (
        <Typography variant="caption" color="error" sx={{ display: 'block', textAlign: 'center', mt: 0.5 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
}
