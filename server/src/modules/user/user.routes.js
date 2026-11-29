import express from 'express';
import validate from '../../middlewares/validate.middleware.js';
import { register } from './user.controller.js';
import { registerValidation } from './user.validation.js';

const router = express.Router();

router.post('/register', registerValidation, validate, register);

export default router;
