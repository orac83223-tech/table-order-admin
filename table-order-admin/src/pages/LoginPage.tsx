import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import ErrorMessage from '@/components/common/ErrorMessage';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login, isLoading, error, clearError, isAuthenticated } = useAuthStore();

  const [storeCode, setStoreCode] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // 이미 인증된 경우 대시보드로 리다이렉트
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!storeCode.trim()) newErrors.storeCode = t('login.storeCodeRequired');
    if (!username.trim()) newErrors.username = t('login.usernameRequired');
    if (!password.trim()) newErrors.password = t('login.passwordRequired');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    if (!validate()) return;

    await login({ storeCode, username, password });
    // 로그인 성공 시 isAuthenticated가 true로 변경되어 useEffect에서 리다이렉트
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        bgcolor: 'grey.100',
        p: 2,
      }}
    >
      <Card sx={{ maxWidth: 400, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" align="center" gutterBottom data-testid="login-title">
            {t('login.title')}
          </Typography>

          {error && <ErrorMessage message={t(error, error)} onClose={clearError} />}

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              fullWidth
              label={t('login.storeCode')}
              name="storeCode"
              value={storeCode}
              onChange={(e) => setStoreCode(e.target.value)}
              error={!!errors.storeCode}
              helperText={errors.storeCode}
              margin="normal"
              autoFocus
              data-testid="login-store-code"
            />
            <TextField
              fullWidth
              label={t('login.username')}
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              error={!!errors.username}
              helperText={errors.username}
              margin="normal"
              data-testid="login-username"
            />
            <TextField
              fullWidth
              label={t('login.password')}
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={!!errors.password}
              helperText={errors.password}
              margin="normal"
              data-testid="login-password"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={isLoading}
              sx={{ mt: 3 }}
              data-testid="login-submit-button"
            >
              {isLoading ? <CircularProgress size={24} /> : t('login.submit')}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;
