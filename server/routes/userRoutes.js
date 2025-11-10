import express from 'express';
import { getUsers, getUserProfile, updateUserStatus, updateUserProfile } from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all users (Admin only)
router.get('/', protect, admin, getUsers);

// Get user profile
router.get('/:id', protect, getUserProfile);

// Update user status (Admin only)
router.put('/:id/status', protect, admin, updateUserStatus);

// Update user profile
router.put('/:id', protect, updateUserProfile);

export default router;

