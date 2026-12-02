import { ModeToggle } from '@/components/mode-toggle';
import { logoutUser } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { LogOut, Settings, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';

const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
];

// Returns the first uppercase letter of the user's name as a fallback avatar
function getUserInitial(user) {
    const name = user?.name?.trim() || user?.email?.trim() || 'U';
    return name.charAt(0).toUpperCase();
}

// Renders the sticky navbar with auth actions and a user profile popover menu
export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const isLoading = useAuthStore((state) => state.isLoading);
    const clearAuth = useAuthStore((state) => state.clearAuth);

    const menuRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        function handleScroll() {
            setIsScrolled(window.scrollY > 16);
        }

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Closes the profile menu when clicking outside or pressing Escape
    useEffect(() => {
        if (!isMenuOpen) return;

        function handleOutsideClick(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
            }
        }

        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isMenuOpen]);

    // Clears session on server and client, then redirects to login
    async function handleLogout() {
        try {
            if (typeof logoutUser === 'function') {
                await logoutUser();
            }
        } catch (error) {
            console.error('Logout request failed:', error);
        } finally {
            clearAuth();
            setIsMenuOpen(false);
            toast.success('Signed out successfully.');
            navigate('/login', { replace: true });
        }
    }

    return (
        <header
            className={`sticky top-0 z-40 px-3 transition-all duration-200 sm:px-6 ${
                isScrolled ? 'pt-2' : 'pt-3'
            }`}
        >
            <div
                className={`mx-auto grid w-full max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 rounded-2xl border px-4 backdrop-blur-xl transition-all duration-200 lg:grid-cols-[1fr_auto_1fr] lg:px-8 ${
                    isScrolled
                        ? 'min-h-16 border-slate-200/90 bg-white/85 shadow-md dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-none'
                        : 'min-h-18 border-slate-200/75 bg-white/70 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/70 dark:shadow-none'
                }`}
            >
                {/* Brand */}
                <Link
                    to='/'
                    aria-label='Brightside Digital home'
                    className='inline-flex items-center gap-2.5 justify-self-start text-xl font-bold tracking-tight text-slate-900 no-underline dark:text-white'
                >
                    <span
                        aria-hidden='true'
                        className='grid size-8 place-items-center rounded-full bg-lime-400 text-base font-extrabold text-slate-950'
                    >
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
                    {navLinks.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className='text-sm font-semibold text-slate-600 no-underline transition-colors hover:text-lime-600 focus-visible:text-lime-600 dark:text-slate-300 dark:hover:text-lime-400 dark:focus-visible:text-lime-400'
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions: Auth / Profile + ModeToggle */}
                <div className='flex items-center justify-self-end gap-2.5'>
                    {isLoading ? (
                        <div
                            aria-hidden='true'
                            className='h-9 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800'
                        />
                    ) : isAuthenticated ? (
                        <div className='relative' ref={menuRef}>
                            <button
                                type='button'
                                onClick={() => setIsMenuOpen((prev) => !prev)}
                                aria-expanded={isMenuOpen}
                                aria-haspopup='menu'
                                aria-label='Open profile menu'
                                className='flex size-9 items-center justify-center rounded-full bg-lime-400 text-sm font-bold text-slate-950 shadow-xs transition-transform hover:scale-105 hover:bg-lime-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-500'
                            >
                                {getUserInitial(user)}
                            </button>

                            {isMenuOpen && (
                                <div
                                    role='menu'
                                    className='absolute right-0 mt-2.5 w-56 rounded-2xl border border-slate-200 bg-white p-2 text-slate-900 shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
                                >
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

                                    <div className='mt-1 flex flex-col gap-0.5'>
                                        <Link
                                            to='/dashboard/profile'
                                            role='menuitem'
                                            onClick={() => setIsMenuOpen(false)}
                                            className='flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 no-underline transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                                        >
                                            <User className='size-4 text-slate-500 dark:text-slate-400' />
                                            <span>Profile</span>
                                        </Link>

                                        <Link
                                            to='/dashboard/settings'
                                            role='menuitem'
                                            onClick={() => setIsMenuOpen(false)}
                                            className='flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 no-underline transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                                        >
                                            <Settings className='size-4 text-slate-500 dark:text-slate-400' />
                                            <span>Settings</span>
                                        </Link>
                                    </div>

                                    <div className='mt-1 border-t border-slate-100 pt-1 dark:border-slate-800'>
                                        <button
                                            type='button'
                                            role='menuitem'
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
                        <div className='flex items-center gap-2'>
                            <Link
                                to='/login'
                                className='rounded-full px-3.5 py-2 text-sm font-semibold text-slate-700 no-underline transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white'
                            >
                                Login
                            </Link>
                            <Link
                                to='/register'
                                className='rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-slate-950 no-underline transition-colors hover:bg-lime-500'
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
