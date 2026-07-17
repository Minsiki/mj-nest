'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="text-4xl">⚠️</span>
      <h1 className="text-lg font-bold text-gray-900">문제가 발생했어요</h1>
      <p className="text-sm text-gray-500">{error.message}</p>
      <button
        onClick={() => reset()}
        className="mt-3 rounded-2xl bg-blue-500 px-6 py-3 text-sm font-bold text-white active:bg-blue-600"
      >
        다시 시도
      </button>
    </main>
  );
}
