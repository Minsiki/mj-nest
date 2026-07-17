'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Box
      component="main"
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.5,
        px: 3,
        textAlign: 'center',
      }}
    >
      <Typography variant="h4">⚠️</Typography>
      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
        문제가 발생했어요
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {error.message}
      </Typography>
      <Button variant="contained" onClick={() => reset()} sx={{ mt: 1.5, px: 4 }}>
        다시 시도
      </Button>
    </Box>
  );
}
