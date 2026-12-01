import api from '../api/axios';

// Register
export const registerUser = async (userData) => {
    const { data } = await api.post('/users/register', userData);
    return data;
};
