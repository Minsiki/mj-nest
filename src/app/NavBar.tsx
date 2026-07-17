'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: '홈', icon: '🏠' },
  { href: '/assets', label: '자산', icon: '💰' },
  { href: '/trends', label: '추이', icon: '📈' },
] as const;

export function NavBar() {
  const pathname = usePathname();

  if (pathname === '/login') return null;

  return (
    <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-md -translate-x-1/2 border-t border-gray-100 bg-white/90 backdrop-blur-md">
      <ul className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const active = pathname?.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex flex-col items-center gap-1 rounded-2xl px-5 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-blue-500' : 'text-gray-400'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
