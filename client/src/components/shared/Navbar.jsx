import { ModeToggle } from '@/components/mode-toggle';
import { logoutUser } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { LogOut, Settings, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';

// Returns the first letter of the user's name or email for the avatar
function getUserInitial(user) {
    const source = user?.name?.trim() || user?.email?.trim() || 'U';
    return source.charAt(0).toUpperCase();
}

// Renders the sticky navbar with navigation, auth actions, and profile menu
export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const isLoading = useAuthStore((state) => state.isLoading);
    const clearAuth = useAuthStore((state) => state.clearAuth);

    const navigate = useNavigate();

    // Clears auth state on server and client, then redirects to login
    async function handleLogout() {
        try {
            await logoutUser();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            clearAuth();
            setIsMenuOpen(false);
            toast.success('Signed out successfully.');
            navigate('/login', { replace: true });
        }
    }

    return (
        <header className='sticky top-0 z-40 px-3 pt-3 sm:px-6'>
            <div className='mx-auto grid w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl border border-slate-200 bg-white/85 px-4 py-2.5 shadow-xs backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85 lg:grid-cols-[1fr_auto_1fr] lg:px-7'>
                {/* Brand */}
                <Link
                    to='/'
                    className='inline-flex items-center gap-2.5 justify-self-start text-xl font-bold tracking-tight text-slate-900 no-underline dark:text-white'
                >
                    <span className='grid size-8 shrink-0 place-items-center rounded-full bg-lime-400 text-base font-extrabold text-slate-950'>
                        B
                    </span>
                    <span>
                        brightside
                        <span className='text-lime-600 dark:text-lime-400'>
                            .
                        </span>
                    </span>
                </Link>

                {/* Navigation Links */}
                <nav
                    aria-label='Main navigation'
                    className='hidden items-center gap-8 lg:flex'
                >
                    <Link
                        to='/'
                        className='text-sm font-medium text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    >
                        Home
                    </Link>
                    <Link
                        to='/about'
                        className='text-sm font-medium text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    >
                        About
                    </Link>
                    <Link
                        to='/contact'
                        className='text-sm font-medium text-slate-600 no-underline transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    >
                        Contact
                    </Link>
                </nav>

                {/* Right Actions: Auth / Profile + Theme Toggle */}
                <div className='flex items-center justify-self-end gap-2'>
                    {!isLoading && isAuthenticated ? (
                        <div className='relative'>
                            <button
                                type='button'
                                onClick={() => setIsMenuOpen((prev) => !prev)}
                                aria-label='Toggle user menu'
                                className='flex size-9 shrink-0 items-center justify-center rounded-full bg-lime-400 text-sm font-bold text-slate-950 transition-colors hover:bg-lime-500'
                            >
                                {getUserInitial(user)}
                            </button>

                            {isMenuOpen && (
                                <div className='absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-slate-900'>
                                    <div className='border-b border-slate-100 px-3 py-2 dark:border-slate-800'>
                                        <p className='truncate text-sm font-semibold text-slate-900 dark:text-white'>
                                            {user?.name || 'Member'}
                                        </p>
                                        {user?.email && (
                                            <p className='truncate text-xs text-slate-500 dark:text-slate-400'>
                                                {user.email}
                                            </p>
                                        )}
                                    </div>

                                    <div className='mt-1 space-y-0.5'>
                                        <Link
                                            to='/dashboard/profile'
                                            onClick={() => setIsMenuOpen(false)}
                                            className='flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 no-underline transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                                        >
                                            <User className='size-4 text-slate-500' />
                                            <span>Profile</span>
                                        </Link>

                                        <Link
                                            to='/dashboard/settings'
                                            onClick={() => setIsMenuOpen(false)}
                                            className='flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-700 no-underline transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                                        >
                                            <Settings className='size-4 text-slate-500' />
                                            <span>Settings</span>
                                        </Link>
                                    </div>

                                    <div className='mt-1 border-t border-slate-100 pt-1 dark:border-slate-800'>
                                        <button
                                            type='button'
                                            onClick={handleLogout}
                                            className='flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50'
                                        >
                                            <LogOut className='size-4' />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className='flex shrink-0 items-center gap-1.5'>
                            <Link
                                to='/login'
                                className='rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-700 no-underline transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'
                            >
                                Login
                            </Link>
                            <Link
                                to='/register'
                                className='rounded-full bg-lime-400 px-4 py-1.5 text-sm font-semibold text-slate-950 no-underline transition-colors hover:bg-lime-500'
                            >
                                Register
                            </Link>
                        </div>
                    )}

                    <ModeToggle />
                </div>
            </div>
        </header>
    );
}
