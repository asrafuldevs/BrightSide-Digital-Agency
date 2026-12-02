import Eyebrow from '@/components/components/Eyebrow';
import RegisterForm from '@/components/components/auth/RegisterForm';
import { Link } from 'react-router';

// Renders the registration page with clean contrast in both light and dark modes
export default function Register() {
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

                    <Eyebrow>Get started</Eyebrow>

                    <h1 className='mt-4 mb-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl'>
                        Build your next move{' '}
                        <span className='text-lime-600 dark:text-lime-400'>
                            with us.
                        </span>
                    </h1>

                    <p className='max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base'>
                        Create your account to launch campaigns, monitor growth,
                        and collaborate with your team in one place.
                    </p>
                </div>

                {/* Right: Register Card Form */}
                <div className='flex justify-center lg:justify-end'>
                    <RegisterForm />
                </div>
            </div>
        </main>
    );
}
