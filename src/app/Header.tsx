'use client';

import { usePathname } from 'next/navigation';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { signOut } from './actions';

export function Header() {
  const pathname = usePathname();

  if (pathname === '/login') return null;

  return (
    <AppBar position="sticky" color="transparent" sx={{ bgcolor: 'background.default' }}>
      <Toolbar sx={{ justifyContent: 'space-between', px: 2.5 }}>
        <Typography variant="subtitle1" color="text.primary" sx={{ fontWeight: 700 }}>
          MJ Nest
        </Typography>
        <form action={signOut}>
          <Button
            type="submit"
            size="small"
            sx={{ color: 'text.secondary', fontWeight: 500, minWidth: 0 }}
          >
            로그아웃
          </Button>
        </form>
      </Toolbar>
    </AppBar>
  );
}
