import express from 'express';
import validate from '../../middlewares/validate.middleware.js';
import { getCurrentUser, login, logout, refresh } from './auth.controller.js';
import { loginValidation } from './auth.validation.js';

const router = express.Router();

router.post('/login', loginValidation, validate, login);

router.get('/me', getCurrentUser);

router.post('/refresh', refresh);

router.post('/logout', logout);

export default router;
