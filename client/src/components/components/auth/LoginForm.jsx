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
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

export default function LoginForm({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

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

            console.log(response);

            if (onLogin) {
                onLogin(response);
            }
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
        <Card className='w-full max-w-md rounded-3xl border border-white/12 bg-[#202f29]/95 p-6 text-white shadow-2xl sm:p-8'>
            <CardHeader className='space-y-2 p-0'>
                <CardTitle className='text-2xl font-bold tracking-tight text-[#f1f5ee] sm:text-3xl'>
                    Welcome back
                </CardTitle>
                <CardDescription className='text-sm text-[#aeb9b1]'>
                    Sign in with your email and password to continue.
                </CardDescription>
            </CardHeader>

            <CardContent className='mt-6 p-0'>
                <form onSubmit={handleSubmit} className='space-y-5' noValidate>
                    {error && (
                        <div
                            role='alert'
                            className='rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-200'
                        >
                            {error}
                        </div>
                    )}

                    {/* Email Field */}
                    <div className='space-y-2'>
                        <Label
                            htmlFor='login-email'
                            className='text-xs font-semibold tracking-wide text-[#dce8d9] uppercase'
                        >
                            Email address
                        </Label>
                        <div className='relative'>
                            <Mail
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#8fa095]'
                            />
                            <Input
                                id='login-email'
                                type='email'
                                autoComplete='email'
                                placeholder='you@example.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='h-12 rounded-2xl border-white/12 bg-[#17231f]/80 pr-4 pl-10 text-sm text-[#f1f5ee] placeholder:text-[#7c8c82] focus-visible:border-[#c7f36b] focus-visible:ring-0'
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className='space-y-2'>
                        <div className='flex items-center justify-between'>
                            <Label
                                htmlFor='login-password'
                                className='text-xs font-semibold tracking-wide text-[#dce8d9] uppercase'
                            >
                                Password
                            </Label>
                            <Link
                                to='#forgot-password'
                                className='text-xs font-medium text-[#c7f36b] no-underline hover:underline'
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <div className='relative'>
                            <Lock
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#8fa095]'
                            />
                            <Input
                                id='login-password'
                                type={showPassword ? 'text' : 'password'}
                                autoComplete='current-password'
                                placeholder='Enter your password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className='h-12 rounded-2xl border-white/12 bg-[#17231f]/80 pr-11 pl-10 text-sm text-[#f1f5ee] placeholder:text-[#7c8c82] focus-visible:border-[#c7f36b] focus-visible:ring-0'
                            />
                            <button
                                type='button'
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                                className='absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-[#96a39a] transition-colors hover:text-[#c7f36b]'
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
                            className='size-4 rounded border-white/20 bg-[#17231f] accent-[#c7f36b]'
                        />
                        <Label
                            htmlFor='remember-me'
                            className='cursor-pointer text-xs font-normal text-[#aeb9b1]'
                        >
                            Keep me signed in on this device
                        </Label>
                    </div>

                    <Button
                        type='submit'
                        disabled={isSubmitting}
                        className='h-12 w-full rounded-full bg-[#c7f36b] px-6 text-sm font-bold text-[#17231f] shadow-[0_10px_24px_rgb(199_243_107/18%)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#b6e651] disabled:opacity-60'
                    >
                        {isSubmitting ? 'Signing in...' : 'Sign in →'}
                    </Button>
                </form>
            </CardContent>

            <CardFooter className='mt-6 mb-4 justify-center border-t border-white/10 p-0 pt-5'>
                <p className='m-0 text-xs text-[#96a39a]'>
                    Don’t have an account?{' '}
                    <Link
                        to='/register'
                        className='font-semibold text-[#c7f36b] no-underline hover:underline'
                    >
                        Create one
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
}
