import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import { signIn } from './actions';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <Box
      component="main"
      sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', px: 3, py: 6 }}
    >
      <Box sx={{ mb: 5 }}>
        <Typography variant="h5" color="text.primary" sx={{ fontWeight: 700 }}>
          MJ Nest
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          우리 부부의 자산을 한눈에
        </Typography>
      </Box>

      <Stack component="form" action={signIn} spacing={2}>
        <TextField label="이메일" name="email" type="email" required fullWidth autoComplete="email" />
        <TextField
          label="비밀번호"
          name="password"
          type="password"
          required
          fullWidth
          autoComplete="current-password"
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 1, py: 1.5 }}>
          로그인
        </Button>
      </Stack>
    </Box>
  );
}
