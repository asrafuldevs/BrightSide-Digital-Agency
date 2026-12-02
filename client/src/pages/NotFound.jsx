import Eyebrow from '@/components/components/Eyebrow';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';
import { Link } from 'react-router';

export default function NotFound() {
    function handleGoBack() {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = '/';
        }
    }

    return (
        <main className='relative flex min-h-screen items-center overflow-hidden bg-stone-50 px-6 py-24 text-stone-900 dark:bg-[#17231f] dark:text-stone-50 lg:px-24'>
            <style>{`
        @keyframes spinRight {
            from {
                transform: rotate(0deg);
            }
            to {
                transform: rotate(360deg);
            }
        }

        @keyframes spinLeft {
            from {
                transform: rotate(0deg);
            }
            to {
                transform: rotate(-360deg);
            }
        }

        .orbit-spin-right {
            animation: spinRight 28s linear infinite;
        }

        .orbit-spin-left {
            animation: spinLeft 38s linear infinite;
        }
        `}</style>

            {/* Subtle ambient glow */}
            <div
                aria-hidden='true'
                className='pointer-events-none absolute top-16 right-10 h-72 w-72 rounded-full bg-lime-400/15 blur-3xl dark:bg-[#c7f36b]/10'
            />

            <div className='relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12'>
                {/* Left: Editorial Headline & Actions */}
                <div className='lg:col-span-7'>
                    <Eyebrow>Page not found</Eyebrow>

                    <div className='mt-5 mb-4 inline-flex items-center gap-3'>
                        <span className='rounded-full border border-lime-700/20 bg-lime-100 px-3.5 py-1 text-xs font-bold tracking-wider text-lime-800 uppercase dark:border-[#c7f36b]/25 dark:bg-[#202f29] dark:text-[#c7f36b]'>
                            Error 404
                        </span>
                        <span className='text-xs font-medium text-stone-500 dark:text-stone-400'>
                            Destination missing
                        </span>
                    </div>

                    <h1 className='m-0 max-w-2xl text-5xl font-bold leading-none tracking-tight text-stone-900 sm:text-6xl lg:text-7xl dark:text-white'>
                        This route took a{' '}
                        <span className='text-lime-700 dark:text-[#c7f36b]'>
                            wrong turn.
                        </span>
                    </h1>

                    <p className='mt-6 mb-10 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300'>
                        The page you’re looking for might have been moved,
                        renamed, or no longer exists. Jump back to the homepage
                        or return to where you started.
                    </p>

                    <div className='flex flex-wrap items-center gap-4'>
                        <Button
                            asChild
                            className='h-13 rounded-full bg-[#c7f36b] px-7 text-sm font-bold text-[#17231f] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#b6e651] hover:shadow-lg sm:text-base'
                        >
                            <Link
                                to='/'
                                className='inline-flex items-center justify-center gap-2.5 no-underline'
                            >
                                <Home className='h-4 w-4 shrink-0 stroke-[2.25]' />
                                <span>Back to home</span>
                            </Link>
                        </Button>

                        <Button
                            type='button'
                            onClick={handleGoBack}
                            variant='outline'
                            className='h-13 rounded-full border-stone-300 bg-white px-7 text-sm font-semibold text-stone-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-700 hover:bg-lime-50 hover:text-lime-900 dark:border-white/15 dark:bg-[#202f29] dark:text-stone-100 dark:hover:border-[#c7f36b] dark:hover:bg-[#283a32] dark:hover:text-[#c7f36b] sm:text-base'
                        >
                            <span className='inline-flex items-center justify-center gap-2.5'>
                                <ArrowLeft className='h-4 w-4 shrink-0 stroke-[2.25]' />
                                <span>Previous page</span>
                            </span>
                        </Button>
                    </div>
                </div>

                {/* Right: Modern Orbit 404 Visual */}
                <div
                    aria-hidden='true'
                    className='relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center lg:col-span-5'
                >
                    {/* Outer rotating ring + dots */}
                    <div className='orbit-spin-right absolute inset-3 rounded-full border border-stone-300/80 dark:border-[#c7f36b]/25'>
                        <span className='absolute top-[12%] left-[18%] h-3 w-3 rounded-full border-2 border-stone-50 bg-lime-600 shadow-sm dark:border-[#17231f] dark:bg-[#c7f36b]' />
                        <span className='absolute right-[14%] bottom-[20%] h-2.5 w-2.5 rounded-full bg-amber-500 dark:bg-[#ffc2a8]' />
                    </div>

                    {/* Inner counter-rotating dashed ring */}
                    <div className='orbit-spin-left absolute inset-12 rounded-full border border-dashed border-stone-400/60 dark:border-white/20' />

                    {/* Center 404 Badge Card */}
                    <div className='relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full border border-stone-200 bg-white text-center shadow-xl dark:border-white/15 dark:bg-[#202f29] dark:shadow-2xl'>
                        <span className='text-[11px] font-bold tracking-widest text-lime-700 uppercase dark:text-[#c7f36b]'>
                            Not found
                        </span>
                        <strong className='mt-1 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl dark:text-white'>
                            404
                        </strong>
                        <span className='mt-1 rounded-full bg-lime-100 px-2.5 py-0.5 text-[11px] font-semibold text-lime-800 dark:bg-[#c7f36b]/15 dark:text-[#c7f36b]'>
                            Off track
                        </span>
                    </div>

                    {/* Floating status tags */}
                    <span className='absolute top-[9%] right-[8%] z-20 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-semibold text-stone-700 shadow-sm dark:border-white/15 dark:bg-[#27372e] dark:text-stone-100'>
                        Broken link
                    </span>

                    <span className='absolute bottom-[12%] left-[4%] z-20 rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-semibold text-stone-700 shadow-sm dark:border-white/15 dark:bg-[#27372e] dark:text-stone-100'>
                        Safe return
                    </span>
                </div>
            </div>
        </main>
    );
}
