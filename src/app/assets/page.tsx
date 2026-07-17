import Link from 'next/link';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import ButtonBase from '@mui/material/ButtonBase';
import { listAssets, listOwners } from '@/lib/assets/queries';
import type { AssetCategory } from '@/lib/validation/asset';
import { NewAssetForm } from './NewAssetForm';

const categoryMeta: Record<AssetCategory, { label: string; icon: string }> = {
  cash: { label: '현금', icon: '💵' },
  savings: { label: '예적금', icon: '🏦' },
  stock: { label: '주식/펀드/ETF', icon: '📊' },
  real_estate: { label: '부동산', icon: '🏠' },
  other: { label: '기타', icon: '📦' },
};

export default async function AssetsPage() {
  const [assets, owners] = await Promise.all([listAssets(), listOwners()]);

  return (
    <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, px: 2.5, pt: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        자산 목록
      </Typography>

      <Card>
        <CardContent sx={{ p: 1 }}>
          {assets.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
              등록된 자산이 없어요
            </Typography>
          ) : (
            <Stack divider={<Divider />}>
              {assets.map((asset) => (
                <ButtonBase
                  key={asset.id}
                  component={Link}
                  href={`/assets/${asset.id}`}
                  sx={{ borderRadius: 2, justifyContent: 'flex-start', px: 1.5, py: 1.5 }}
                >
                  <Stack
                    direction="row"
                    sx={{ alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
                  >
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 2.5,
                          bgcolor: 'grey.100',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 18,
                        }}
                      >
                        {categoryMeta[asset.category].icon}
                      </Box>
                      <Stack sx={{ alignItems: 'flex-start' }}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {asset.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {categoryMeta[asset.category].label} · {asset.ownerName}
                        </Typography>
                      </Stack>
                    </Stack>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {asset.currentValue.toLocaleString('ko-KR')}원
                    </Typography>
                  </Stack>
                </ButtonBase>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            새 자산 등록
          </Typography>
          <NewAssetForm owners={owners} />
        </CardContent>
      </Card>
    </Box>
  );
}
