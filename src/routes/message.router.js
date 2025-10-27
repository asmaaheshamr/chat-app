import express from 'express';
import { protectRoute } from '../middleware/auth.middleware.js';
import { getUsers, getMessage, sendMessage, deleteMessage } from '../controllers/message.controlles.js';

const router = express.Router();

router.get('/users', protectRoute, getUsers);
router.get('/:userId', protectRoute, getMessage);
router.post('/users', protectRoute, sendMessage);
router.get('/users/msId', protectRoute, deleteMessage)

export default router;
