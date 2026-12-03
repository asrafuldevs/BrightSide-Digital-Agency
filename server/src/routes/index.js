import express from 'express';

import authRoutes from '../modules/auth/auth.routes.js';
import contactRoutes from '../modules/contact/contact.routes.js';
import userRoutes from '../modules/user/user.routes.js';

const router = express.Router();

router.use('/users', userRoutes);
router.use('/auth', authRoutes);
router.use('/contacts', contactRoutes);

export default router;
