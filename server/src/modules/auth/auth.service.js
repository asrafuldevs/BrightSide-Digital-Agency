import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../../config/database.js';

export const loginUser = async (email, password) => {
    // Find user
    const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [
        email,
    ]);

    if (users.length === 0) {
        throw new Error('Invalid email or password');
    }

    const user = users[0];

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error('Invalid email or password');
    }

    // Generate JWT
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '1d',
        }
    );

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            phoneNumber: user.phoneNumber,
        },
        token,
    };
};
