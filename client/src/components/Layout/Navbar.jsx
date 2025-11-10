import { AppBar, Toolbar, Typography, Button, Box, Avatar } from '@mui/material';
import { Logout, Dashboard } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { getUser, logout as logoutUser } from '../../utils/auth';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <AppBar
      position="static"
      sx={{
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
        boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3)',
      }}
    >
      <Toolbar>
        <Dashboard sx={{ mr: 2, fontSize: 28 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, fontSize: '1.25rem' }}>
          Payplex Dashboard
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            sx={{
              bgcolor: 'rgba(255,255,255,0.25)',
              width: 40,
              height: 40,
              fontWeight: 600,
            }}
          >
            {user?.fullName?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 500 }}>
            {user?.fullName}
          </Typography>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              color="inherit"
              startIcon={<Logout />}
              onClick={handleLogout}
              sx={{ fontWeight: 600, textTransform: 'none' }}
            >
              Logout
            </Button>
          </motion.div>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

