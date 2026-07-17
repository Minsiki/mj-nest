import { notFound } from 'next/navigation';
import { getAssetById, getAssetHistory } from '@/lib/assets/queries';
import { UpdateValueForm } from './UpdateValueForm';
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

  const history = await getAssetHistory(id);

  return (
    <main>
      <h1>{asset.name}</h1>
      <p>소유자: {asset.ownerName}</p>
      <p>현재 값: {asset.currentValue.toLocaleString('ko-KR')}원</p>

      <UpdateValueForm assetId={asset.id} currentValue={asset.currentValue} />
      <DeleteAssetButton assetId={asset.id} />

      <h2>값 변화 히스토리</h2>
      <ul>
        {history.map((point) => (
          <li key={point.recordedAt}>
            {new Date(point.recordedAt).toLocaleString('ko-KR')} —{' '}
            {point.value.toLocaleString('ko-KR')}원
          </li>
        ))}
      </ul>
    </main>
  );
}
