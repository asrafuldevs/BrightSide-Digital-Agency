import bcrypt from 'bcryptjs';
import db from '../../config/database.js';

const createAdmin = async () => {
    try {
        const name = process.env.ADMIN_NAME;
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;
        const phoneNumber = process.env.ADMIN_PHONE_NUMBER;

        const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS || 12);

        // Validate Environment Variables
        if (!name || !email || !password || !phoneNumber) {
            throw new Error(
                'ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required'
            );
        }

        if (
            !Number.isInteger(saltRounds) ||
            saltRounds < 10 ||
            saltRounds > 15
        ) {
            throw new Error('Invalid BCRYPT_SALT_ROUNDS configuration');
        }

        if (password.length < 8 || password.length > 72) {
            throw new Error(
                'Admin password must be between 8 and 72 characters'
            );
        }

        // Check Existing Admin
        const [existingUsers] = await db.execute(
            `SELECT id, role, is_deleted
                FROM users
                WHERE email = ?
                LIMIT 1`,
            [email]
        );

        if (existingUsers.length > 0) {
            const existingUser = existingUsers[0];

            if (existingUser.is_deleted) {
                throw new Error('Admin email belongs to a deleted account');
            }

            if (existingUser.role === 'ADMIN') {
                console.log('Admin already exists');
                return;
            }

            throw new Error(
                'This email already belongs to a USER account. Promote it manually before using it as Admin.'
            );
        }

        // Hash Admin Password
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create Admin
        const [result] = await db.execute(
            `INSERT INTO users (
                name,
                email,
                phone_number,
                password,
                role
            ) VALUES (?, ?, ?, ?, ?)`,
            [name, email, phoneNumber, hashedPassword, 'ADMIN']
        );

        console.log(`Admin created successfully. ID: ${result.insertId}`);
    } catch (error) {
        console.error('Admin creation failed:', error.message);
        throw error;
    }
};

export default createAdmin;
