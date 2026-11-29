import express from 'express';

import { register } from './user.controller.js';
import { registerValidation } from './user.validation.js';

import validate from '../../middlewares/validate.middleware.js';

const router = express.Router();

router.post('/register', registerValidation, validate, register);

export default router;
