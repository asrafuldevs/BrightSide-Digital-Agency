import bcrypt from 'bcryptjs';
import db from '../../config/database.js';
import ApiError from '../../utils/ApiError.js';
import {
    generateAccessToken,
    generateTokens,
    verifyRefreshToken,
} from '../../utils/jwt.js';



// Login
export const loginUser = async (email, password) => {
    const [users] = await db.execute(
        `SELECT id, name, email, phone_number, password, role
            FROM users
            WHERE email = ? AND is_deleted = FALSE
            LIMIT 1`,
        [email]
    );

    if (users.length === 0) {
        throw new ApiError(401, 'Invalid email or password');
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new ApiError(401, 'Invalid email or password');
    }

    const tokens = generateTokens(user);

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phoneNumber: user.phone_number,
            role: user.role,
        },
        ...tokens,
    };
};





// Refresh Access Token
export const refreshAccessToken = async (refreshToken) => {
    if (!refreshToken) {
        throw new ApiError(401, 'Refresh token is required');
    }

    let decoded;

    try {
        decoded = verifyRefreshToken(refreshToken);
    } catch {
        throw new ApiError(401, 'Invalid or expired refresh token');
    }

    // Check user
    const [users] = await db.execute(
        `SELECT id, email, role
            FROM users
            WHERE id = ? AND is_deleted = FALSE
            LIMIT 1`,
        [decoded.id]
    );

    if (users.length === 0) {
        throw new ApiError(401, 'User not found or account is inactive');
    }

    const user = users[0];

    // Generate only new Access Token
    return generateAccessToken({
        id: user.id,
        email: user.email,
        role: user.role,
    });
};
