import React from 'react';
import Alert from '@mui/material/Alert';
import { useTranslation } from 'react-i18next';

interface ErrorMessageProps {
  message: string;
  onClose?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onClose }) => {
  const { t } = useTranslation();

  return (
    <Alert severity="error" onClose={onClose} data-testid="error-message" sx={{ mb: 2 }}>
      {t(message, message)}
    </Alert>
  );
};

export default ErrorMessage;
