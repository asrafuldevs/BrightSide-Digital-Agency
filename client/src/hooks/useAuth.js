import { useEffect } from 'react';
import { getCurrentUser } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';

// Loads the authenticated user once when the app starts
const useAuth = () => {
    const setUser = useAuthStore((state) => state.setUser);
    const clearAuth = useAuthStore((state) => state.clearAuth);
    const setLoading = useAuthStore((state) => state.setLoading);

    useEffect(() => {
        let isMounted = true;

        const initializeAuth = async () => {
            try {
                const response = await getCurrentUser();
                const currentUser =
                    response?.data?.user ?? response?.data ?? null;

                if (isMounted) {
                    setUser(currentUser);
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
