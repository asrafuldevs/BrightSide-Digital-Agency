import express from 'express';

import authenticate from '../../middlewares/authenticate.middleware.js';
import isAdmin from '../../middlewares/isAdmin.middleware.js';
import validate from '../../middlewares/validate.middleware.js';

import {
    getUsersValidation,
    updateUserRoleValidation,
    updateUserValidation,
    userIdValidation,
} from './user.validation.js';

import {
    changeUserRole,
    getSingleUser,
    getUsers,
    removeUser,
    updateSingleUser,
} from './user.controller.js';

const router = express.Router();

// All routes below require Admin authentication
router.use(authenticate, isAdmin);

// Get All Users
router.get('/', getUsersValidation, validate, getUsers);

// Get Single User
router.get('/:id', userIdValidation, validate, getSingleUser);

// Update User
router.patch('/:id', updateUserValidation, validate, updateSingleUser);

// Update User Role
router.patch('/:id/role', updateUserRoleValidation, validate, changeUserRole);

// Delete User
router.delete('/:id', userIdValidation, validate, removeUser);

export default router;
