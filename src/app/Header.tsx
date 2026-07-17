'use client';

import { usePathname } from 'next/navigation';
import { signOut } from './actions';

export function Header() {
  const pathname = usePathname();

  if (pathname === '/login') return null;

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-gray-50/90 px-5 py-4 backdrop-blur-md">
      <span className="text-base font-bold text-gray-900">MJ Nest</span>
      <form action={signOut}>
        <button type="submit" className="text-xs font-medium text-gray-400 active:text-gray-600">
          로그아웃
        </button>
      </form>
    </header>
  );
}
