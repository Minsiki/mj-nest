import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { getNetWorthTrend } from '@/lib/assets/queries';
import { TrendLineChart } from './TrendLineChart';

export default async function TrendsPage() {
  const trend = await getNetWorthTrend();

  return (
    <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, px: 2.5, pt: 2 }}>
      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        순자산 추이
      </Typography>

      <Card>
        <CardContent>
          {trend.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
              아직 기록된 추이가 없어요
            </Typography>
          ) : (
            <TrendLineChart data={trend} />
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
