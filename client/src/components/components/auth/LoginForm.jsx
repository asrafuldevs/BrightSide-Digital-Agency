import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { loginUser } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { toast } from 'sonner';

// Handles user sign-in and redirects back to the previous page or home
export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const setUser = useAuthStore((state) => state.setUser);

    const navigate = useNavigate();
    const location = useLocation();

    // Submits login credentials and navigates on success
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim() || !password.trim()) {
            setError('Please enter both your email address and password.');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await loginUser({
                email: email.trim(),
                password,
            });

            const loggedInUser = response?.data?.user ?? response?.data ?? null;
            if (loggedInUser) {
                setUser(loggedInUser);
            }

            toast.success('Successfully signed in!');

            const redirectPath = location.state?.from?.pathname || '/';
            navigate(redirectPath, { replace: true });
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    'Invalid email or password. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:p-8'>
            <CardHeader className='space-y-1.5 p-0'>
                <CardTitle className='text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl'>
                    Welcome back
                </CardTitle>
                <CardDescription className='text-sm text-slate-600 dark:text-slate-400'>
                    Sign in with your email and password to continue.
                </CardDescription>
            </CardHeader>

            <CardContent className='mt-6 p-0'>
                <form onSubmit={handleSubmit} className='space-y-5' noValidate>
                    {error && (
                        <div
                            role='alert'
                            className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300'
                        >
                            {error}
                        </div>
                    )}

                    {/* Email Field */}
                    <div className='space-y-2'>
                        <Label
                            htmlFor='login-email'
                            className='text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300'
                        >
                            Email address
                        </Label>
                        <div className='relative'>
                            <Mail
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400'
                            />
                            <Input
                                id='login-email'
                                type='email'
                                autoComplete='email'
                                placeholder='you@example.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='h-11 rounded-xl border-slate-300 bg-slate-50 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-lime-600 focus-visible:ring-0 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus-visible:border-lime-400'
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className='space-y-2'>
                        <div className='flex items-center justify-between'>
                            <Label
                                htmlFor='login-password'
                                className='text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300'
                            >
                                Password
                            </Label>
                            <Link
                                to='#forgot-password'
                                className='text-xs font-semibold text-lime-700 no-underline hover:underline dark:text-lime-400'
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <div className='relative'>
                            <Lock
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400'
                            />
                            <Input
                                id='login-password'
                                type={showPassword ? 'text' : 'password'}
                                autoComplete='current-password'
                                placeholder='Enter your password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className='h-11 rounded-xl border-slate-300 bg-slate-50 pr-11 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-lime-600 focus-visible:ring-0 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus-visible:border-lime-400'
                            />
                            <button
                                type='button'
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                                className='absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                            >
                                {showPassword ? (
                                    <EyeOff className='size-4' />
                                ) : (
                                    <Eye className='size-4' />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Remember Me */}
                    <div className='flex items-center gap-2.5'>
                        <input
                            id='remember-me'
                            type='checkbox'
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className='size-4 rounded border-slate-300 accent-lime-500 dark:border-slate-700'
                        />
                        <Label
                            htmlFor='remember-me'
                            className='cursor-pointer text-xs font-normal text-slate-600 dark:text-slate-400'
                        >
                            Keep me signed in on this device
                        </Label>
                    </div>

                    <Button
                        type='submit'
                        disabled={isSubmitting}
                        className='h-11 w-full rounded-full bg-lime-400 px-6 text-sm font-bold text-slate-950 transition-colors hover:bg-lime-500 disabled:opacity-60'
                    >
                        {isSubmitting ? 'Signing in...' : 'Sign in →'}
                    </Button>
                </form>
            </CardContent>

            <CardFooter className='mt-6 mb-4 justify-center border-t border-slate-200 p-0 pt-5 dark:border-slate-800 bg-transparent dark:bg-transparent'>
                <p className='text-xs text-slate-600 dark:text-slate-400'>
                    Don’t have an account?{' '}
                    <Link
                        to='/register'
                        className='font-semibold text-lime-700 no-underline hover:underline dark:text-lime-400'
                    >
                        Create one
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
}
