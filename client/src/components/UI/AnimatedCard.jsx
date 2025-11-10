import { Paper } from '@mui/material';
import { motion } from 'framer-motion';

const AnimatedCard = ({ children, sx = {}, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Paper
        elevation={8}
        sx={{
          p: 4,
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          ...sx,
        }}
      >
        {children}
      </Paper>
    </motion.div>
  );
};

export default AnimatedCard;

