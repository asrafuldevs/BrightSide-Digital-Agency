import Eyebrow from '@/components/components/Eyebrow';
import LoginForm from '@/components/components/auth/LoginForm';
import { Link } from 'react-router';

// Renders the login page with clean contrast in both light and dark modes
export default function Login() {
    return (
        <main className='min-h-screen flex items-center justify-center bg-slate-50 px-6 py-16 text-slate-900 dark:bg-slate-950 dark:text-slate-100 lg:px-12'>
            <div className='mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2'>
                {/* Left: Brand Intro */}
                <div className='max-w-xl'>
                    <Link
                        to='/'
                        aria-label='Brightside Digital home'
                        className='mb-8 inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 no-underline dark:text-white'
                    >
                        <span
                            aria-hidden='true'
                            className='grid size-8 place-items-center rounded-xl bg-lime-400 text-base font-extrabold text-slate-950'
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

                    <Eyebrow>Member portal</Eyebrow>

                    <h1 className='mt-4 mb-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl'>
                        Sign in to track{' '}
                        <span className='text-lime-600 dark:text-lime-400'>
                            your growth.
                        </span>
                    </h1>

                    <p className='max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base'>
                        Access your campaigns, performance reports, and team
                        updates in one focused workspace.
                    </p>
                </div>

                {/* Right: Login Card Form */}
                <div className='flex justify-center lg:justify-end'>
                    <LoginForm />
                </div>
            </div>
        </main>
    );
}
