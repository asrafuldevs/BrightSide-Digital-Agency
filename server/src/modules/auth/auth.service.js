import bcrypt from 'bcryptjs';
import db from '../../config/database.js';
import ApiError from '../../utils/ApiError.js';
import {
    generateAccessToken,
    generateTokens,
    verifyRefreshToken,
} from '../../utils/jwt.js';

//register
export const registerUser = async (userData) => {
    const { name, email, phoneNumber, password } = userData;

    // Check existing email
    const [emailExists] = await db.execute(
        'SELECT id FROM users WHERE email = ? LIMIT 1',
        [email]
    );

    if (emailExists.length > 0) {
        throw new ApiError(409, 'Email already exists');
    }

    // Check existing phone number
    const [phoneExists] = await db.execute(
        'SELECT id FROM users WHERE phone_number = ? LIMIT 1',
        [phoneNumber]
    );

    if (phoneExists.length > 0) {
        throw new ApiError(409, 'Phone number already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const [result] = await db.execute(
        `INSERT INTO users (
            name,
            email,
            phone_number,
            password
        ) VALUES (?, ?, ?, ?)`,
        [name, email, phoneNumber, hashedPassword]
    );

    // Return safe user data
    return {
        id: result.insertId,
        name,
        email,
        phoneNumber,
        role: 'USER',
    };
};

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

export const changeUserPassword = async (
    userId,
    currentPassword,
    newPassword
) => {
    const [users] = await db.execute(
        `SELECT id, password
            FROM users
            WHERE id = ? AND is_deleted = FALSE
            LIMIT 1`,
        [userId]
    );

    if (!users.length) {
        throw new ApiError(404, 'User not found');
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
        throw new ApiError(400, 'Current password is incorrect');
    }

    if (currentPassword === newPassword) {
        throw new ApiError(
            400,
            'New password must be different from current password'
        );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await db.execute(
        `UPDATE users
            SET password = ?
            WHERE id = ?`,
        [hashedPassword, userId]
    );

    return null;
};
