import ApiResponse from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';

import {
    getAllUsers,
    getUserById,
    updateUser,
    updateUserRole,
    deleteUser,
} from './user.service.js';

// Get All Users
export const getUsers = asyncHandler(async (req, res) => {
    const result = await getAllUsers(req.query);

    res.status(200).json(
        new ApiResponse(200, 'Users fetched successfully', result)
    );
});

// Get Single User
export const getSingleUser = asyncHandler(async (req, res) => {
    const user = await getUserById(req.params.id);

    res.status(200).json(
        new ApiResponse(200, 'User fetched successfully', user)
    );
});

// Update User
export const updateSingleUser = asyncHandler(async (req, res) => {
    const user = await updateUser(req.params.id, req.body);

    res.status(200).json(
        new ApiResponse(200, 'User updated successfully', user)
    );
});

// Update User Role
export const changeUserRole = asyncHandler(async (req, res) => {
    const user = await updateUserRole(req.params.id, req.body.role);

    res.status(200).json(
        new ApiResponse(200, 'User role updated successfully', user)
    );
});

// Delete User
export const removeUser = asyncHandler(async (req, res) => {
    if (Number(req.params.id) === Number(req.user.id)) {
        return res
            .status(400)
            .json(new ApiResponse(400, 'You cannot delete your own account'));
    }

    await deleteUser(req.params.id);

    res.status(200).json(
        new ApiResponse(200, 'User deleted successfully', null)
    );
});
