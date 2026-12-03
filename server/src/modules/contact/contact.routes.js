import express from 'express';

import authenticate from '../../middlewares/authenticate.middleware.js';
import isAdmin from '../../middlewares/isAdmin.middleware.js';
import validate from '../../middlewares/validate.middleware.js';

import {
    contactIdValidation,
    contactValidation,
    getContactsValidation,
    updateContactValidation,
} from './contact.validation.js';

import {
    createMessage,
    deleteMessage,
    getAllMessages,
    getSingleMessage,
    updateMessage,
} from './contact.controller.js';

const router = express.Router();

// Public Route
router.post('/create-message', contactValidation, validate, createMessage);

// Admin Routes
router.get(
    '/',
    authenticate,
    isAdmin,
    getContactsValidation,
    validate,
    getAllMessages
);

router.get(
    '/:id',
    authenticate,
    isAdmin,
    contactIdValidation,
    validate,
    getSingleMessage
);

router.patch(
    '/:id',
    authenticate,
    isAdmin,
    updateContactValidation,
    validate,
    updateMessage
);

router.delete(
    '/:id',
    authenticate,
    isAdmin,
    contactIdValidation,
    validate,
    deleteMessage
);

export default router;
