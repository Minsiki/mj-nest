'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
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

export function NewAssetForm({ owners }: { owners: Owner[] }) {
  const [error, setError] = useState<string | null>(null);
  const [displayValue, setDisplayValue] = useState('');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <Stack
      component="form"
      spacing={2}
      sx={{ mt: 2 }}
      action={(formData: FormData) => {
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
    >
      <TextField label="이름" name="name" required fullWidth placeholder="예: 주택청약" />

      <TextField label="카테고리" name="category" select required fullWidth defaultValue="cash">
        {categoryOptions.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        label="현재 값 (원)"
        name="currentValue"
        required
        fullWidth
        placeholder="0"
        slotProps={{ htmlInput: { inputMode: 'numeric' } }}
        value={displayValue}
        onChange={(e) => setDisplayValue(formatNumberInput(e.target.value))}
      />

      <TextField label="소유자" name="ownerId" select required fullWidth defaultValue={owners[0]?.id ?? ''}>
        {owners.map((owner) => (
          <MenuItem key={owner.id} value={owner.id}>
            {owner.displayName}
          </MenuItem>
        ))}
      </TextField>

      <TextField label="메모" name="notes" fullWidth placeholder="선택 사항" />

      {error && <Alert severity="error">{error}</Alert>}

      <Button type="submit" variant="contained" size="large" fullWidth disabled={isPending} sx={{ py: 1.5 }}>
        {isPending ? '저장 중...' : '등록하기'}
      </Button>
    </Stack>
  );
}
