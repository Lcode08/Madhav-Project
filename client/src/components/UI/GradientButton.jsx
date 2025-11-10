import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import { gradients } from '../../styles/theme';

const GradientButton = ({ children, onClick, disabled, loading, fullWidth, ...props }) => {
  return (
    <motion.div
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      style={{ width: fullWidth ? '100%' : 'auto' }}
    >
      <Button
        {...props}
        onClick={onClick}
        disabled={disabled || loading}
        fullWidth={fullWidth}
        variant="contained"
        size="large"
        sx={{
          py: 1.8,
          px: 4,
          background: gradients.primary,
          fontWeight: 600,
          fontSize: '1rem',
          textTransform: 'none',
          borderRadius: 2,
          boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
          '&:hover': {
            background: gradients.secondary,
            boxShadow: '0 6px 20px rgba(99, 102, 241, 0.5)',
            transform: 'translateY(-2px)',
          },
          '&:disabled': {
            background: '#cbd5e1',
          },
          ...props.sx,
        }}
      >
        {loading ? 'Loading...' : children}
      </Button>
    </motion.div>
  );
};

export default GradientButton;

