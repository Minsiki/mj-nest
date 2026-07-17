import { notFound } from 'next/navigation';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import { getAssetById, getAssetHistory, listOwners } from '@/lib/assets/queries';
import { UpdateValueForm } from './UpdateValueForm';
import { UpdateOwnerForm } from './UpdateOwnerForm';
import { DeleteAssetButton } from './DeleteAssetButton';

export default async function AssetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const asset = await getAssetById(id);
  if (!asset) {
    notFound();
  }

  const [history, owners] = await Promise.all([
    getAssetHistory(id).then((points) => [...points].reverse()),
    listOwners(),
  ]);

  return (
    <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, px: 2.5, pt: 2 }}>
      <Card>
        <CardContent>
          <UpdateOwnerForm assetId={asset.id} ownerId={asset.ownerId} owners={owners} />
          <Typography variant="h6" sx={{ fontWeight: 700, mt: 1.5 }}>
            {asset.name}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
            {asset.currentValue.toLocaleString('ko-KR')}
            <Typography component="span" variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
              원
            </Typography>
          </Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            값 수정
          </Typography>
          <UpdateValueForm assetId={asset.id} currentValue={asset.currentValue} />
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            값 변화 히스토리
          </Typography>
          <Stack divider={<Divider />} sx={{ mt: 1 }}>
            {history.map((point) => (
              <Stack
                key={point.recordedAt}
                direction="row"
                sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1.25 }}
              >
                <Typography variant="body2" color="text.secondary">
                  {new Date(point.recordedAt).toLocaleString('ko-KR')}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {point.value.toLocaleString('ko-KR')}원
                </Typography>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>

      <DeleteAssetButton assetId={asset.id} />
    </Box>
  );
}
