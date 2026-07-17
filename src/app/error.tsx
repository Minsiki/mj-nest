'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <h1>문제가 발생했습니다</h1>
      <p>{error.message}</p>
      <button onClick={() => reset()}>다시 시도</button>
    </main>
  );
}
