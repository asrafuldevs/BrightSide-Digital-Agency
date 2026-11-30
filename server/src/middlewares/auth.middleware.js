import ApiError from '../utils/ApiError.js';
import { verifyAccessToken } from '../utils/jwt.js';

const authenticate = (req, res, next) => {
    try {
        // Get Access Token from cookie
        const token = req.cookies?.accessToken;

        if (!token) {
            throw new ApiError(401, 'Access token is required');
        }

        // Verify Access Token
        const decoded = verifyAccessToken(token);

        // Attach authenticated user to request
        req.user = decoded;

        next();
    } catch (error) {
        if (error instanceof ApiError) {
            return next(error);
        }

        return next(new ApiError(401, 'Invalid or expired access token'));
    }
};

export default authenticate;
