import { notFound } from 'next/navigation';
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
    <main className="flex flex-1 flex-col gap-4 px-5 pt-8">
      <section className="rounded-3xl bg-white p-5">
        <UpdateOwnerForm
          assetId={asset.id}
          ownerId={asset.ownerId}
          ownerName={asset.ownerName}
          owners={owners}
        />
        <h1 className="mt-1 text-xl font-bold text-gray-900">{asset.name}</h1>
        <p className="mt-3 text-[28px] font-bold tracking-tight text-gray-900">
          {asset.currentValue.toLocaleString('ko-KR')}
          <span className="text-lg font-semibold text-gray-500">원</span>
        </p>
      </section>

      <section className="rounded-3xl bg-white p-5">
        <h2 className="text-sm font-bold text-gray-900">값 수정</h2>
        <UpdateValueForm assetId={asset.id} currentValue={asset.currentValue} />
      </section>

      <section className="rounded-3xl bg-white p-5">
        <h2 className="text-sm font-bold text-gray-900">값 변화 히스토리</h2>
        <ul className="mt-3 flex flex-col divide-y divide-gray-100">
          {history.map((point) => (
            <li key={point.recordedAt} className="flex items-center justify-between py-2.5 text-sm">
              <span className="text-gray-500">
                {new Date(point.recordedAt).toLocaleString('ko-KR')}
              </span>
              <span className="font-semibold text-gray-900">
                {point.value.toLocaleString('ko-KR')}원
              </span>
            </li>
          ))}
        </ul>
      </section>

      <DeleteAssetButton assetId={asset.id} />
    </main>
  );
}
