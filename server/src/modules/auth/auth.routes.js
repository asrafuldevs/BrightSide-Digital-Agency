import express from 'express';

import authenticate from '../../middlewares/authenticate.middleware.js';
import validate from '../../middlewares/validate.middleware.js';

import { register } from '../user/user.controller.js';

import { registerValidation } from '../user/user.validation.js';

import {
    changePassword,
    getCurrentUser,
    login,
    logout,
    refresh,
} from './auth.controller.js';

import {
    changePasswordValidation,
    loginValidation,
} from './auth.validation.js';

const router = express.Router();

// Public Routes
router.post('/register', registerValidation, validate, register);

router.post('/login', loginValidation, validate, login);

// Refresh Token
router.post('/refresh', refresh);

// Logout
router.post('/logout', logout);

// Protected Routes
router.get('/me', authenticate, getCurrentUser);

router.patch(
    '/change-password',
    authenticate,
    changePasswordValidation,
    validate,
    changePassword
);

export default router;
