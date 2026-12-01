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
import { Link } from 'react-router';

export default function RegisterForm({ onRegister }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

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
            const response = await registerUser({
                name: name.trim(),
                email: email.trim(),
                phoneNumber: phoneNumber.trim(),
                password,
            });

            console.log(response);

            if (onRegister) {
                onRegister(response);
            }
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
        <Card className='w-full max-w-md rounded-3xl border border-white/12 bg-[#202f29]/95 p-6 text-white shadow-2xl sm:p-8'>
            <CardHeader className='space-y-2 p-0'>
                <CardTitle className='text-2xl font-bold tracking-tight text-[#f1f5ee] sm:text-3xl'>
                    Create account
                </CardTitle>
                <CardDescription className='text-sm text-[#aeb9b1]'>
                    Enter your details below to get started with Brightside.
                </CardDescription>
            </CardHeader>

            <CardContent className='mt-6 p-0'>
                <form onSubmit={handleSubmit} className='space-y-4' noValidate>
                    {error && (
                        <div
                            role='alert'
                            className='rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-200'
                        >
                            {error}
                        </div>
                    )}

                    {/* Name Field */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-name'
                            className='text-xs font-semibold tracking-wide text-[#dce8d9] uppercase'
                        >
                            Full name
                        </Label>
                        <div className='relative'>
                            <User
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#8fa095]'
                            />
                            <Input
                                id='register-name'
                                name='name'
                                type='text'
                                autoComplete='name'
                                placeholder='Alex Rahman'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className='h-12 rounded-2xl border-white/12 bg-[#17231f]/80 pr-4 pl-10 text-sm text-[#f1f5ee] placeholder:text-[#7c8c82] focus-visible:border-[#c7f36b] focus-visible:ring-0'
                            />
                        </div>
                    </div>

                    {/* Email Field */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-email'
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
                                id='register-email'
                                name='email'
                                type='email'
                                autoComplete='email'
                                placeholder='you@example.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className='h-12 rounded-2xl border-white/12 bg-[#17231f]/80 pr-4 pl-10 text-sm text-[#f1f5ee] placeholder:text-[#7c8c82] focus-visible:border-[#c7f36b] focus-visible:ring-0'
                            />
                        </div>
                    </div>

                    {/* Phone Number Field */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-phone'
                            className='text-xs font-semibold tracking-wide text-[#dce8d9] uppercase'
                        >
                            Phone number
                        </Label>
                        <div className='relative'>
                            <Phone
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#8fa095]'
                            />
                            <Input
                                id='register-phone'
                                name='phoneNumber'
                                type='tel'
                                autoComplete='tel'
                                placeholder='+880 1700-000000'
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                className='h-12 rounded-2xl border-white/12 bg-[#17231f]/80 pr-4 pl-10 text-sm text-[#f1f5ee] placeholder:text-[#7c8c82] focus-visible:border-[#c7f36b] focus-visible:ring-0'
                            />
                        </div>
                    </div>

                    {/* Password Bar 1: Password */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-password'
                            className='text-xs font-semibold tracking-wide text-[#dce8d9] uppercase'
                        >
                            Password
                        </Label>
                        <div className='relative'>
                            <Lock
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#8fa095]'
                            />
                            <Input
                                id='register-password'
                                name='password'
                                type={showPassword ? 'text' : 'password'}
                                autoComplete='new-password'
                                placeholder='Create a password'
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

                    {/* Password Bar 2: Confirm Password */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='register-confirm-password'
                            className='text-xs font-semibold tracking-wide text-[#dce8d9] uppercase'
                        >
                            Confirm password
                        </Label>
                        <div className='relative'>
                            <Lock
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#8fa095]'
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
                                className='h-12 rounded-2xl border-white/12 bg-[#17231f]/80 pr-11 pl-10 text-sm text-[#f1f5ee] placeholder:text-[#7c8c82] focus-visible:border-[#c7f36b] focus-visible:ring-0'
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
                                className='absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-[#96a39a] transition-colors hover:text-[#c7f36b]'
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
                        className='mt-2 h-12 w-full rounded-full bg-[#c7f36b] px-6 text-sm font-bold text-[#17231f] shadow-[0_10px_24px_rgb(199_243_107/18%)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#b6e651] disabled:opacity-60'
                    >
                        {isSubmitting
                            ? 'Creating account...'
                            : 'Create account →'}
                    </Button>
                </form>
            </CardContent>

            <CardFooter className='mt-6 mb-4 justify-center border-t border-white/10 p-0 pt-5'>
                <p className='m-0 text-xs text-[#96a39a]'>
                    Already have an account?{' '}
                    <Link
                        to='/login'
                        className='font-semibold text-[#c7f36b] no-underline hover:underline'
                    >
                        Sign in
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
}
