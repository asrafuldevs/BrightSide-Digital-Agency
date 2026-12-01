import api from '../api/axios';

// Login
export const loginUser = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
};

// Logout
export const logoutUser = async () => {
    const { data } = await api.post('/auth/logout');
    return data;
};

// Get Current User
export const getCurrentUser = async () => {
    const { data } = await api.get('/auth/me');
    return data;
};

// Refresh Token
export const refreshAccessToken = async () => {
    const { data } = await api.post('/auth/refresh');
    return data;
};
