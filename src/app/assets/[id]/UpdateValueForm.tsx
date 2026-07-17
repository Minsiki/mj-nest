'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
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
    <Stack
      component="form"
      spacing={1.5}
      sx={{ mt: 1.5 }}
      action={(formData: FormData) => {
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
    >
      <Stack direction="row" spacing={1}>
        <TextField
          name="value"
          required
          fullWidth
          size="small"
          slotProps={{ htmlInput: { inputMode: 'numeric' } }}
          value={displayValue}
          onChange={(e) => setDisplayValue(formatNumberInput(e.target.value))}
        />
        <Button type="submit" variant="contained" disabled={isPending} sx={{ px: 3 }}>
          {isPending ? '저장 중' : '수정'}
        </Button>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
    </Stack>
  );
}
