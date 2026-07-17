import { signIn } from './actions';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main>
      <h1>MJ Nest 로그인</h1>
      <form action={signIn}>
        <label>
          이메일
          <input type="email" name="email" required />
        </label>
        <label>
          비밀번호
          <input type="password" name="password" required />
        </label>
        {error && <p role="alert">{error}</p>}
        <button type="submit">로그인</button>
      </form>
    </main>
  );
}
