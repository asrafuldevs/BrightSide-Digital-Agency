import bcrypt from 'bcryptjs';
import db from '../../config/database.js';
import ApiError from '../../utils/ApiError.js';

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
