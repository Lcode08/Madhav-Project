import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  CircularProgress,
  Avatar,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Chip,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Person } from '@mui/icons-material';
import { motion } from 'framer-motion';
import api from '../../utils/api';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    userId: null,
    userName: '',
    newStatus: '',
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      if (response.data.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (userId, userName, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    setConfirmDialog({
      open: true,
      userId,
      userName,
      newStatus,
    });
  };

  const confirmStatusUpdate = async () => {
    try {
      const response = await api.put(`/users/${confirmDialog.userId}/status`, {
        status: confirmDialog.newStatus,
      });
      if (response.data.success) {
        toast.success(`User status updated to ${confirmDialog.newStatus}`);
        setUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id === confirmDialog.userId
              ? { ...user, status: confirmDialog.newStatus }
              : user
          )
        );
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setConfirmDialog({ open: false, userId: null, userName: '', newStatus: '' });
    }
  };

  const columns = [
    {
      field: 'profilePhoto',
      headerName: 'Photo',
      width: 100,
      renderCell: (params) => (
        <Avatar
          src={params.value}
          sx={{ width: 50, height: 50, border: '2px solid #667eea' }}
        >
          <Person />
        </Avatar>
      ),
      sortable: false,
    },
    {
      field: 'fullName',
      headerName: 'Name',
      width: 200,
      flex: 1,
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 250,
      flex: 1,
    },
    {
      field: 'contactNumber',
      headerName: 'Contact',
      width: 150,
    },
    {
      field: 'dateOfBirth',
      headerName: 'Date of Birth',
      width: 150,
      valueFormatter: (params) =>
        params.value ? new Date(params.value).toLocaleDateString() : 'N/A',
    },
    {
      field: 'address',
      headerName: 'Address',
      width: 250,
      flex: 1,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === 'active' ? 'success' : 'default'}
          sx={{ fontWeight: 'bold' }}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Change Status',
      width: 180,
      sortable: false,
      renderCell: (params) => (
        <Switch
          checked={params.row.status === 'active'}
          onChange={() =>
            handleStatusChange(
              params.row._id,
              params.row.fullName,
              params.row.status
            )
          }
          color="primary"
        />
      ),
    },
  ];

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Paper
          elevation={8}
          sx={{
            p: 4,
            borderRadius: 4,
            height: '100%',
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
              }}
            >
              User Management
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Total Users: <strong>{users.length}</strong>
            </Typography>
          </Box>

          <Box sx={{ height: 650, width: '100%' }}>
            <DataGrid
              rows={users}
              columns={columns}
              getRowId={(row) => row._id}
              pageSize={10}
              rowsPerPageOptions={[10, 25, 50]}
              disableSelectionOnClick
              sx={{
                border: 'none',
                '& .MuiDataGrid-cell': {
                  borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                },
                '& .MuiDataGrid-cell:hover': {
                  backgroundColor: 'rgba(99, 102, 241, 0.08)',
                },
                '& .MuiDataGrid-columnHeaders': {
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  border: 'none',
                },
                '& .MuiDataGrid-footerContainer': {
                  borderTop: '1px solid rgba(0, 0, 0, 0.05)',
                },
              }}
            />
          </Box>
        </Paper>
      </motion.div>

      <Dialog
        open={confirmDialog.open}
        onClose={() => setConfirmDialog({ ...confirmDialog, open: false })}
        PaperProps={{
          sx: {
            borderRadius: 3,
            minWidth: 400,
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 600, fontSize: '1.25rem' }}>Confirm Status Change</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ fontSize: '1rem' }}>
            Are you sure you want to change <strong>{confirmDialog.userName}</strong>'s status to{' '}
            <strong style={{ color: confirmDialog.newStatus === 'active' ? '#10b981' : '#ef4444' }}>
              {confirmDialog.newStatus}
            </strong>
            ?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button
            onClick={() => setConfirmDialog({ ...confirmDialog, open: false })}
            sx={{ textTransform: 'none', fontWeight: 500 }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmStatusUpdate}
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
              '&:hover': {
                background: 'linear-gradient(135deg, #5568d3 0%, #7c3aed 50%, #db2777 100%)',
                transform: 'translateY(-1px)',
                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
              },
            }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminDashboard;

