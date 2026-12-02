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
import { registerUser } from '@/services/user.service';
import { Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';

// Handles user registration, shows a toast, and redirects to login
export default function RegisterForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    // Validates inputs, creates account, and redirects to the login page
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (
            !name.trim() ||
            !email.trim() ||
            !phoneNumber.trim() ||
            !password.trim() ||
            !confirmPassword.trim()
        ) {
            setError('Please fill out all fields to create your account.');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Both password fields must match.');
            return;
        }

        setIsSubmitting(true);

        try {
            // eslint-disable-next-line no-unused-vars
            const response = await registerUser({
                name: name.trim(),
                email: email.trim(),
                phoneNumber: phoneNumber.trim(),
                password,
            });

            toast.success('Registration successful! Please sign in.');

            navigate('/login', { replace: true });
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    'Registration failed. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:p-8'>
            <CardHeader className='space-y-1.5 p-0'>
                <CardTitle className='text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl'>
                    Create account
                </CardTitle>
                <CardDescription className='text-sm text-slate-600 dark:text-slate-400'>
                    Enter your details below to get started with Brightside.
                </CardDescription>
            </CardHeader>

            <CardContent className='mt-6 p-0'>
                <form onSubmit={handleSubmit} className='space-y-4' noValidate>
                    {error && (
                        <div
                            role='alert'
                            className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300'
                        >
                            {error}
                        </div>
                    )}

                    {/* Name Field */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-name'
                            className='text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300'
                        >
                            Full name
                        </Label>
                        <div className='relative'>
                            <User
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400'
                            />
                            <Input
                                id='register-name'
                                name='name'
                                type='text'
                                autoComplete='name'
                                placeholder='Alex Rahman'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className='h-11 rounded-xl border-slate-300 bg-slate-50 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-lime-600 focus-visible:ring-0 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus-visible:border-lime-400'
                            />
                        </div>
                    </div>

                    {/* Email Field */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-email'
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
                                id='register-email'
                                name='email'
                                type='email'
                                autoComplete='email'
                                placeholder='you@example.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='h-11 rounded-xl border-slate-300 bg-slate-50 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-lime-600 focus-visible:ring-0 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus-visible:border-lime-400'
                            />
                        </div>
                    </div>

                    {/* Phone Number Field */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-phone'
                            className='text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300'
                        >
                            Phone number
                        </Label>
                        <div className='relative'>
                            <Phone
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400'
                            />
                            <Input
                                id='register-phone'
                                name='phoneNumber'
                                type='tel'
                                autoComplete='tel'
                                placeholder='+880 1700-000000'
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                className='h-11 rounded-xl border-slate-300 bg-slate-50 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-lime-600 focus-visible:ring-0 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus-visible:border-lime-400'
                            />
                        </div>
                    </div>

                    {/* Password Bar 1: Password */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-password'
                            className='text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300'
                        >
                            Password
                        </Label>
                        <div className='relative'>
                            <Lock
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400'
                            />
                            <Input
                                id='register-password'
                                name='password'
                                type={showPassword ? 'text' : 'password'}
                                autoComplete='new-password'
                                placeholder='Create a password'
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

                    {/* Password Bar 2: Confirm Password */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-confirm-password'
                            className='text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300'
                        >
                            Confirm password
                        </Label>
                        <div className='relative'>
                            <Lock
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400'
                            />
                            <Input
                                id='register-confirm-password'
                                name='confirmPassword'
                                type={showConfirmPassword ? 'text' : 'password'}
                                autoComplete='new-password'
                                placeholder='Re-enter your password'
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                className='h-11 rounded-xl border-slate-300 bg-slate-50 pr-11 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-lime-600 focus-visible:ring-0 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus-visible:border-lime-400'
                            />
                            <button
                                type='button'
                                onClick={() =>
                                    setShowConfirmPassword((prev) => !prev)
                                }
                                aria-label={
                                    showConfirmPassword
                                        ? 'Hide confirm password'
                                        : 'Show confirm password'
                                }
                                className='absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className='size-4' />
                                ) : (
                                    <Eye className='size-4' />
                                )}
                            </button>
                        </div>
                    </div>

                    <Button
                        type='submit'
                        disabled={isSubmitting}
                        className='mt-2 h-11 w-full rounded-full bg-lime-400 px-6 text-sm font-bold text-slate-950 transition-colors hover:bg-lime-500 disabled:opacity-60'
                    >
                        {isSubmitting
                            ? 'Creating account...'
                            : 'Create account →'}
                    </Button>
                </form>
            </CardContent>

            <CardFooter className='mt-6 mb-4 justify-center border-t bg-none border-slate-200 p-0 pt-5 dark:border-slate-800 bg-transparent dark:bg-transparent'>
                <p className='text-xs text-slate-600 dark:text-slate-400'>
                    Already have an account?{' '}
                    <Link
                        to='/login'
                        className='font-semibold text-lime-700 no-underline hover:underline dark:text-lime-400'
                    >
                        Sign in
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
}
