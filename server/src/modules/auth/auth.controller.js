import asyncHandler from '../../utils/asyncHandler.js';
import { loginUser } from './auth.service.js';

export const login = asyncHandler(async (req, res) => {
    const result = await loginUser(req.body.email, req.body.password);

    res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result,
    });
});
