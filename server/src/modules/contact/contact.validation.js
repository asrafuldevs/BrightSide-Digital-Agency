import { body, param, query } from 'express-validator';

export const contactValidation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ max: 255 })
        .withMessage('Name cannot exceed 255 characters'),

    body('email')
        .trim()
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Please provide a valid email address')
        .normalizeEmail(),

    body('phone')
        .optional({ values: 'falsy' })
        .trim()
        .matches(/^\+?[0-9\s()-]{10,20}$/)
        .withMessage('Please provide a valid phone number'),

    body('message')
        .trim()
        .notEmpty()
        .withMessage('Message is required')
        .isLength({ max: 1000 })
        .withMessage('Message cannot exceed 1000 characters'),
];

// Get All Messages Validation
export const getContactsValidation = [
    query('status')
        .optional()
        .isIn(['NEW', 'READ', 'ARCHIVED'])
        .withMessage('Invalid message status'),

    query('search')
        .optional()
        .trim()
        .isLength({ max: 255 })
        .withMessage('Search is too long'),

    query('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),

    query('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),
];

// ID Validation
export const contactIdValidation = [
    param('id').isInt({ min: 1 }).withMessage('Invalid contact message ID'),
];

// Update Status Validation
export const updateContactValidation = [
    ...contactIdValidation,

    body('status')
        .notEmpty()
        .withMessage('Status is required')
        .isIn(['NEW', 'READ', 'ARCHIVED'])
        .withMessage('Invalid message status'),
];
