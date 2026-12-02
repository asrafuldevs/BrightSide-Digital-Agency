import { useEffect } from 'react';
import { getCurrentUser } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';

const useAuth = () => {
    const setUser = useAuthStore((state) => state.setUser);
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const setLoading = useAuthStore((state) => state.setLoading);

    useEffect(() => {
        let isMounted = true;

        const initializeAuth = async () => {
            try {
                const response = await getCurrentUser();
                if (isMounted) {
                    setUser(response.data.user);
                }
            } catch (error) {
                if (isMounted) {
                    clearAuth();
                }
                console.error('Error fetching current user:', error);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        initializeAuth();

        return () => {
            isMounted = false;
        };
    }, [setUser, clearAuth, setLoading]);
};

export default useAuth;
