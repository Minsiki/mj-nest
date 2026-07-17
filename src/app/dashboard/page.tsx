import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import { alpha } from '@mui/material/styles';
import { getNetWorthSummary } from '@/lib/assets/queries';
import type { AssetCategory } from '@/lib/validation/asset';
import { CategoryPieChart, CHART_COLORS } from './CategoryPieChart';

const categoryLabels: Record<AssetCategory, string> = {
  cash: '현금',
  savings: '예적금',
  stock: '주식/펀드/ETF',
  real_estate: '부동산',
  other: '기타',
};

export default async function DashboardPage() {
  const summary = await getNetWorthSummary();

  return (
    <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, px: 2.5, pt: 2 }}>
      <Box>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          우리 부부의 순자산
        </Typography>
        <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700, mt: 1 }}>
          {summary.total.toLocaleString('ko-KR')}
          <Typography component="span" variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
            원
          </Typography>
        </Typography>
      </Box>

      <Card>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            카테고리별 비중
          </Typography>
          {summary.byCategory.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
              등록된 자산이 없어요
            </Typography>
          ) : (
            <>
              <CategoryPieChart
                data={summary.byCategory.map((c) => ({
                  name: categoryLabels[c.category],
                  value: c.total,
                }))}
              />
              <Stack spacing={1.5} sx={{ mt: 1 }}>
                {summary.byCategory.map((c, index) => (
                  <Stack
                    key={c.category}
                    direction="row"
                    sx={{ alignItems: 'center', justifyContent: 'space-between' }}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          bgcolor: CHART_COLORS[index % CHART_COLORS.length],
                        }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {categoryLabels[c.category]}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {c.total.toLocaleString('ko-KR')}원
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            구성원별 비중
          </Typography>
          <Stack divider={<Divider />} sx={{ mt: 1 }}>
            {summary.byOwner.map((o) => (
              <Stack
                key={o.ownerId}
                direction="row"
                sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1.5 }}
              >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      fontSize: 14,
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                      color: 'primary.main',
                    }}
                  >
                    {o.ownerName.slice(0, 1)}
                  </Avatar>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {o.ownerName}
                  </Typography>
                </Stack>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {o.total.toLocaleString('ko-KR')}원
                </Typography>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
