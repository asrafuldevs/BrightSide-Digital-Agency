import { useEffect } from 'react';
import { getCurrentUser } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';

const useAuth = () => {
    const setUser = useAuthStore((state) => state.setUser);
    const clearAuth = useAuthStore((state) => state.clearAuth);

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const response = await getCurrentUser();
                setUser(response.data.user);
            } catch (error) {
                clearAuth();
                console.error('Error fetching current user:', error);
            }
        };

        initializeAuth();
    }, [setUser, clearAuth]);
};

export default useAuth;
