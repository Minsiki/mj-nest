'use client';

import { usePathname, useRouter } from 'next/navigation';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';

const navItems = [
  { href: '/dashboard', label: '홈', icon: <HomeRoundedIcon /> },
  { href: '/assets', label: '자산', icon: <AccountBalanceWalletRoundedIcon /> },
  { href: '/trends', label: '추이', icon: <TrendingUpRoundedIcon /> },
] as const;

export function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/login') return null;

  const activeIndex = navItems.findIndex((item) => pathname?.startsWith(item.href));

  return (
    <Paper
      elevation={0}
      sx={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 480,
        borderTop: '1px solid',
        borderColor: 'divider',
        borderRadius: 0,
        zIndex: 50,
      }}
    >
      <BottomNavigation
        showLabels
        value={activeIndex === -1 ? false : activeIndex}
        onChange={(_, newValue: number) => router.push(navItems[newValue].href)}
      >
        {navItems.map((item) => (
          <BottomNavigationAction key={item.href} label={item.label} icon={item.icon} />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
