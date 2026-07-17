import { signIn } from './actions';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex flex-1 flex-col justify-center px-6 py-12">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-gray-900">MJ Nest</h1>
        <p className="mt-2 text-sm text-gray-500">우리 부부의 자산을 한눈에</p>
      </div>

      <form action={signIn} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">
            이메일
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            className="rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-base text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500"
            placeholder="you@example.com"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-gray-700">
            비밀번호
          </label>
          <input
            id="password"
            type="password"
            name="password"
            required
            className="rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-base text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-500"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-500">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-4 rounded-2xl bg-blue-500 py-4 text-base font-bold text-white transition-colors active:bg-blue-600"
        >
          로그인
        </button>
      </form>
    </main>
  );
}
