import jwt from 'jsonwebtoken';

// Generate Access Token
export const generateAccessToken = (payload) => {
    return jwt.sign(
        { ...payload, type: 'access' },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
            algorithm: 'HS256',
        }
    );
};

// Generate Refresh Token
export const generateRefreshToken = (payload) => {
    return jwt.sign(
        { ...payload, type: 'refresh' },
        process.env.JWT_REFRESH_SECRET,
        {
            expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
            algorithm: 'HS256',
        }
    );
};

// Verify Access Token
export const verifyAccessToken = (token) => {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET, {
        algorithms: ['HS256'],
    });

    if (decoded.type !== 'access' || !decoded.id) {
        throw new Error('Invalid access token');
    }

    return decoded;
};

// Verify Refresh Token
export const verifyRefreshToken = (token) => {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET, {
        algorithms: ['HS256'],
    });

    if (decoded.type !== 'refresh' || !decoded.id) {
        throw new Error('Invalid refresh token');
    }

    return decoded;
};

// Generate Both Tokens
export const generateTokens = (user) => {
    const payload = {
        id: user.id,
        email: user.email,
        role: user.role,
    };

    return {
        accessToken: generateAccessToken(payload),
        refreshToken: generateRefreshToken(payload),
    };
};
