import ApiResponse from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';

import {
    createContactMessage,
    getAllContactMessages,
    getContactMessageById,
    updateContactMessage,
    deleteContactMessage,
} from './contact.service.js';

// Create Message (Public)
export const createMessage = asyncHandler(async (req, res) => {
    const message = await createContactMessage(req.body);

    res.status(201).json(
        new ApiResponse(201, 'Message created successfully', message)
    );
});

// Get All Messages (Admin)
export const getAllMessages = asyncHandler(async (req, res) => {
    const result = await getAllContactMessages(req.query);

    res.status(200).json(
        new ApiResponse(200, 'Messages fetched successfully', result)
    );
});

// Get Single Message (Admin)
export const getSingleMessage = asyncHandler(async (req, res) => {
    const message = await getContactMessageById(req.params.id);

    res.status(200).json(
        new ApiResponse(200, 'Message fetched successfully', message)
    );
});

// Update Message Status (Admin)
export const updateMessage = asyncHandler(async (req, res) => {
    const message = await updateContactMessage(req.params.id, req.body.status);

    res.status(200).json(
        new ApiResponse(200, 'Message updated successfully', message)
    );
});

// Delete Message (Admin)
export const deleteMessage = asyncHandler(async (req, res) => {
    await deleteContactMessage(req.params.id);

    res.status(200).json(
        new ApiResponse(200, 'Message deleted successfully', null)
    );
});
