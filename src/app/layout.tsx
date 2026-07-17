import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import './globals.css';
import { ThemeRegistry } from './ThemeRegistry';
import { Header } from './Header';
import { NavBar } from './NavBar';

export const metadata = {
  title: 'MJ Nest',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <ThemeRegistry>
          <Box
            sx={{
              mx: 'auto',
              display: 'flex',
              minHeight: '100vh',
              width: '100%',
              maxWidth: 480,
              flexDirection: 'column',
              bgcolor: 'background.default',
              pb: 12,
            }}
          >
            <Header />
            {children}
          </Box>
          <NavBar />
        </ThemeRegistry>
      </body>
    </html>
  );
}
