import ApiError from '../utils/ApiError.js';

const isAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'ADMIN') {
        return next(new ApiError(403, 'Only admin can access this resource'));
    }

    next();
};

export default isAdmin;
