import type { ReactNode } from 'react';
import './globals.css';
import { Header } from './Header';
import { NavBar } from './NavBar';

export const metadata = {
  title: 'MJ Nest',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-gray-50 pb-24">
          <Header />
          {children}
        </div>
        <NavBar />
      </body>
    </html>
  );
}
