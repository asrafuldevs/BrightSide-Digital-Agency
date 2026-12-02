import ApiResponse from '../../utils/ApiResponse.js';
import asyncHandler from '../../utils/asyncHandler.js';
import {
    accessCookieOptions,
    clearAuthCookies,
    refreshCookieOptions,
} from '../../utils/cookie.js';
import { loginUser, refreshAccessToken } from './auth.service.js';

// Login
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const result = await loginUser(email, password);

    const { accessToken, refreshToken, user } = result;

    // Set both cookies
    res.cookie('accessToken', accessToken, accessCookieOptions);
    res.cookie('refreshToken', refreshToken, refreshCookieOptions);

    res.status(200).json(new ApiResponse(200, 'Login successful', user));
});

// Get Current User
export const getCurrentUser = asyncHandler(async (req, res) => {
    const user = req.user;

    res.status(200).json(
        new ApiResponse(200, 'Current user fetched successfully', user)
    );
});

// Refresh Access Token
export const refresh = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    const accessToken = await refreshAccessToken(refreshToken);

    // Set new Access Token cookie
    res.cookie('accessToken', accessToken, accessCookieOptions);

    res.status(200).json(
        new ApiResponse(200, 'Access token refreshed successfully')
    );
});

// Logout
export const logout = asyncHandler(async (req, res) => {
    // Clear both cookies
    clearAuthCookies(res);

    res.status(200).json(new ApiResponse(200, 'Logout successful'));
});
