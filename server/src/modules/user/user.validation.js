import { body, param, query } from 'express-validator';

// Get All Users Validation
export const getUsersValidation = [
    query('search')
        .optional()
        .trim()
        .isLength({ max: 255 })
        .withMessage('Search is too long'),

    query('role')
        .optional()
        .isIn(['USER', 'ADMIN'])
        .withMessage('Invalid user role'),

    query('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),

    query('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),
];

// User ID Validation
export const userIdValidation = [
    param('id').isInt({ min: 1 }).withMessage('Invalid user ID'),
];

// Update User Validation
export const updateUserValidation = [
    ...userIdValidation,

    body('name')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Name cannot be empty')
        .isLength({ max: 100 })
        .withMessage('Name cannot exceed 100 characters'),

    body('email')
        .optional()
        .trim()
        .isEmail()
        .withMessage('Please provide a valid email address')
        .normalizeEmail(),

    body('phoneNumber')
        .optional()
        .trim()
        .matches(/^\+?[0-9\s()-]{10,20}$/)
        .withMessage('Please provide a valid phone number'),

    body('avatarUrl')
        .optional({ nullable: true })
        .isURL({ require_protocol: true })
        .withMessage('Please provide a valid avatar URL'),
];

// Update User Role Validation
export const updateUserRoleValidation = [
    ...userIdValidation,

    body('role')
        .notEmpty()
        .withMessage('Role is required')
        .isIn(['USER', 'ADMIN'])
        .withMessage('Invalid user role'),
];
