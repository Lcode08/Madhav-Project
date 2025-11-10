import { useState } from 'react';
import { Box, Typography, Container, IconButton, InputAdornment, Avatar, Button } from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  Phone,
  Home,
  CalendarToday,
  PhotoCamera,
  PersonAdd,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import api from '../../utils/api';
import { setAuth } from '../../utils/auth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import AnimatedCard from '../UI/AnimatedCard';
import GradientButton from '../UI/GradientButton';
import FormField from '../UI/FormField';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    address: '',
    contactNumber: '',
    dateOfBirth: '',
    profilePhoto: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size should be less than 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, profilePhoto: reader.result });
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/auth/register', formData);
      if (response.data.success) {
        setAuth(response.data.data, response.data.data.token);
        toast.success('Registration successful!');
        navigate(response.data.data.role === 'admin' ? '/admin' : '/user');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', py: 4 }}>
        <AnimatedCard sx={{ width: '100%' }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)',
                }}
              >
                <PersonAdd sx={{ fontSize: 40, color: 'white' }} />
              </Box>
            </motion.div>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
              }}
            >
              Create Account
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Join us and get started today
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}>
                <Avatar
                  src={preview}
                  sx={{
                    width: 120,
                    height: 120,
                    mb: 2,
                    border: '4px solid',
                    borderImage: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%) 1',
                    boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)',
                  }}
                >
                  <Person sx={{ fontSize: 60 }} />
                </Avatar>
              </motion.div>
              <Button
                variant="outlined"
                component="label"
                startIcon={<PhotoCamera />}
                sx={{
                  textTransform: 'none',
                  borderRadius: 2,
                  borderColor: '#6366f1',
                  color: '#6366f1',
                  '&:hover': { borderColor: '#8b5cf6', background: 'rgba(99, 102, 241, 0.05)' },
                }}
              >
                Upload Photo
                <input type="file" hidden accept="image/*" onChange={handlePhotoChange} />
              </Button>
            </Box>

            <FormField
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              icon={<Person sx={{ color: '#6366f1' }} />}
            />

            <FormField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              icon={<Email sx={{ color: '#6366f1' }} />}
            />

            <FormField
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              required
              icon={<Lock sx={{ color: '#6366f1' }} />}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <FormField
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              multiline
              rows={2}
              icon={<Home sx={{ color: '#6366f1' }} />}
            />

            <FormField
              label="Contact Number"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              required
              icon={<Phone sx={{ color: '#6366f1' }} />}
            />

            <FormField
              label="Date of Birth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
              InputLabelProps={{ shrink: true }}
              icon={<CalendarToday sx={{ color: '#6366f1' }} />}
            />

            <GradientButton type="submit" fullWidth loading={loading} sx={{ mt: 2 }}>
              Create Account
            </GradientButton>

            <Typography variant="body2" align="center" sx={{ mt: 4, color: 'text.secondary' }}>
              Already have an account?{' '}
              <Typography
                component="span"
                onClick={() => navigate('/login')}
                sx={{
                  color: '#6366f1',
                  fontWeight: 600,
                  cursor: 'pointer',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                Sign In
              </Typography>
            </Typography>
          </Box>
        </AnimatedCard>
      </Box>
    </Container>
  );
};

export default RegisterForm;

