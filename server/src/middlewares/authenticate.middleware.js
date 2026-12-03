import db from '../config/database.js';
import ApiError from '../utils/ApiError.js';
import { verifyAccessToken } from '../utils/jwt.js';

const authenticate = async (req, res, next) => {
    try {
        // Get Access Token
        const token = req.cookies?.accessToken;

        if (!token) {
            throw new ApiError(401, 'Access token is required');
        }

        // Verify Access Token
        const decoded = verifyAccessToken(token);

        // Get Current User from Database
        const [users] = await db.execute(
            `SELECT id, name, email, role
                FROM users
                WHERE id = ? AND is_deleted = FALSE
                LIMIT 1`,
            [decoded.id]
        );

        if (!users.length) {
            throw new ApiError(401, 'User not found or account is inactive');
        }

        // Attach Current User
        req.user = users[0];

        next();
    } catch (error) {
        if (error instanceof ApiError) {
            return next(error);
        }

        return next(new ApiError(401, 'Invalid or expired access token'));
    }
};

export default authenticate;
