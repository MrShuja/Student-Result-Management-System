import express from 'express';
import { login, register, updatePassword } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.put('/update-password', protect, updatePassword);

export default router;