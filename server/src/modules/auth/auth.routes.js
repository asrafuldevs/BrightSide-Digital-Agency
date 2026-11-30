import express from 'express';
import validate from '../../middlewares/validate.middleware.js';
import { login, logout, refresh } from './auth.controller.js';
import { loginValidation } from './auth.validation.js';

const router = express.Router();

router.post('/login', loginValidation, validate, login);

router.post('/refresh', refresh);

router.post('/logout', logout);

export default router;
