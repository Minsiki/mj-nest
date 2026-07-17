import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'MJ Nest',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <nav>
          <Link href="/dashboard">대시보드</Link>
          <Link href="/assets">자산 목록</Link>
          <Link href="/trends">추이</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
