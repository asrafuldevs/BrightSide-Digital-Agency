import Eyebrow from '@/components/components/Eyebrow';
import { Button } from '@/components/ui/button';

const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
const yAxis = ['$250k', '$180k', '$110k', '$40k'];

export default function Hero() {
    return (
        <section
            id='home'
            aria-labelledby='hero-title'
            className='relative grid min-h-180 grid-cols-1 items-center gap-12 bg-stone-50 px-6 py-20 text-stone-900 dark:bg-[#111813] dark:text-[#edf2eb] lg:grid-cols-[0.95fr_1.05fr] lg:px-24'
        >
            {/* Left side: Headline, CTA & Trust */}
            <div id='about' className='max-w-xl'>
                <Eyebrow>Your growth, in good company</Eyebrow>

                <h1
                    id='hero-title'
                    className='mt-5 mb-5 text-5xl font-bold leading-none tracking-tight text-stone-900 sm:text-6xl lg:text-7xl dark:text-[#edf2eb]'
                >
                    Make your next move{' '}
                    <span className='text-lime-700 dark:text-[#8fbd4b]'>
                        your best one.
                    </span>
                </h1>

                <p className='max-w-lg text-base leading-relaxed text-stone-600 sm:text-lg dark:text-[#aebbb0]'>
                    We turn big ambitions into measurable growth with sharp
                    strategy, standout creative, and digital marketing that
                    works harder.
                </p>

                <div className='mt-8 flex flex-wrap items-center gap-6'>
                    <Button
                        asChild
                        className='h-12 rounded-full bg-[#c7f36b] px-6 text-sm font-bold text-[#17231f] hover:bg-[#b6e651]'
                    >
                        <a href='#contact'>Let’s talk growth →</a>
                    </Button>

                    <a
                        href='#results'
                        className='text-sm font-bold text-stone-700 no-underline transition-colors hover:text-lime-700 dark:text-[#dce8d9] dark:hover:text-[#c7f36b]'
                    >
                        See what we do ↓
                    </a>
                </div>

                <div className='mt-12 flex items-center gap-3'>
                    <div className='flex' aria-hidden='true'>
                        <span className='grid h-8 w-8 place-items-center rounded-full border-2 border-stone-50 bg-amber-100 text-xs font-bold text-stone-900 dark:border-[#111813] dark:bg-[#e4d7c5] dark:text-[#17231f]'>
                            J
                        </span>
                        <span className='-ml-2 grid h-8 w-8 place-items-center rounded-full border-2 border-stone-50 bg-lime-100 text-xs font-bold text-stone-900 dark:border-[#111813] dark:bg-[#cce4bd] dark:text-[#17231f]'>
                            M
                        </span>
                        <span className='-ml-2 grid h-8 w-8 place-items-center rounded-full border-2 border-stone-50 bg-orange-100 text-xs font-bold text-stone-900 dark:border-[#111813] dark:bg-[#f1cbbd] dark:text-[#17231f]'>
                            A
                        </span>
                    </div>

                    <p className='m-0 text-xs leading-normal text-stone-500 dark:text-[#96a39a]'>
                        <strong className='text-sm text-stone-900 dark:text-[#edf2eb]'>
                            Good people. Great results.
                        </strong>
                        <br />
                        Built around your next big thing.
                    </p>
                </div>
            </div>

            {/* Right side: Campaign Card */}
            <div className='relative mx-auto w-full max-w-xl'>
                <div className='rounded-3xl border border-stone-200 bg-white p-6 text-stone-900 shadow-lg sm:p-8 dark:border-[#2d3b30] dark:bg-[#1b261e] dark:text-white dark:shadow-2xl'>
                    <div className='flex items-center justify-between text-xs font-semibold tracking-wider text-stone-500 dark:text-[#96a39a]'>
                        <span className='inline-flex items-center gap-2'>
                            <span className='h-2 w-2 rounded-full bg-lime-600 dark:bg-[#8fbd4b]' />
                            LIVE CAMPAIGN
                        </span>
                        <span aria-hidden='true'>•••</span>
                    </div>

                    <div className='mt-6 flex items-end justify-between'>
                        <div>
                            <p className='m-0 text-xs text-stone-500 dark:text-[#96a39a]'>
                                Revenue generated
                            </p>
                            <h2 className='mt-1 mb-0 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-white'>
                                $248,930
                            </h2>
                        </div>
                        <span className='rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-800 dark:bg-[#263829] dark:text-[#c7f36b]'>
                            ↗ 18.6%
                        </span>
                    </div>

                    {/* Chart */}
                    <div className='relative mt-6 h-44 pl-10'>
                        <div
                            aria-hidden='true'
                            className='absolute inset-y-0 left-0 flex flex-col justify-between text-[11px] text-stone-400 dark:text-[#7f8d83]'
                        >
                            {yAxis.map((item) => (
                                <span key={item}>{item}</span>
                            ))}
                        </div>

                        <svg
                            viewBox='0 0 460 180'
                            role='img'
                            aria-labelledby='hero-chart-title'
                            className='h-full w-full overflow-visible'
                        >
                            <title id='hero-chart-title'>
                                Campaign revenue growth over six months
                            </title>
                            <defs>
                                <linearGradient
                                    id='heroLimeFill'
                                    x1='0'
                                    x2='0'
                                    y1='0'
                                    y2='1'
                                >
                                    <stop
                                        offset='0%'
                                        stopColor='#9acb55'
                                        stopOpacity='0.35'
                                    />
                                    <stop
                                        offset='100%'
                                        stopColor='#9acb55'
                                        stopOpacity='0'
                                    />
                                </linearGradient>
                            </defs>

                            <line
                                x1='0'
                                y1='0'
                                x2='460'
                                y2='0'
                                className='stroke-stone-200 dark:stroke-[#2a382d]'
                                strokeWidth='1'
                            />
                            <line
                                x1='0'
                                y1='60'
                                x2='460'
                                y2='60'
                                className='stroke-stone-200 dark:stroke-[#2a382d]'
                                strokeWidth='1'
                            />
                            <line
                                x1='0'
                                y1='120'
                                x2='460'
                                y2='120'
                                className='stroke-stone-200 dark:stroke-[#2a382d]'
                                strokeWidth='1'
                            />
                            <line
                                x1='0'
                                y1='180'
                                x2='460'
                                y2='180'
                                className='stroke-stone-200 dark:stroke-[#2a382d]'
                                strokeWidth='1'
                            />

                            <path
                                fill='url(#heroLimeFill)'
                                d='M0 148 C35 136 40 122 76 129 S119 105 153 111 S195 84 230 96 S276 65 307 76 S353 39 383 54 S428 22 460 16 V180 H0Z'
                            />
                            <path
                                fill='none'
                                stroke='#8fbd4b'
                                strokeLinecap='round'
                                strokeWidth='3'
                                d='M0 148 C35 136 40 122 76 129 S119 105 153 111 S195 84 230 96 S276 65 307 76 S353 39 383 54 S428 22 460 16'
                            />
                            <circle cx='460' cy='16' r='5' fill='#c7f36b' />
                        </svg>
                    </div>

                    <div
                        aria-hidden='true'
                        className='mt-2 ml-10 flex justify-between text-[11px] font-semibold text-stone-400 dark:text-[#7f8d83]'
                    >
                        {months.map((m) => (
                            <span key={m}>{m}</span>
                        ))}
                    </div>

                    <div className='mt-6 flex items-center justify-between border-t border-stone-200 pt-4 text-xs text-stone-500 dark:border-[#2a382d] dark:text-[#96a39a]'>
                        <span className='inline-flex items-center gap-2'>
                            <span className='h-2 w-2 rounded-full bg-lime-600 dark:bg-[#9acb55]' />
                            Campaign performance
                        </span>
                        <span>Last 6 months ⌄</span>
                    </div>
                </div>

                {/* Floating badge: Top right */}
                <div className='mt-4 flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-lg sm:absolute sm:-top-4 sm:-right-6 sm:mt-0 dark:border-white/15 dark:bg-[#202e27] dark:text-white'>
                    <span className='grid h-8 w-8 place-items-center rounded-lg bg-lime-100 text-sm font-bold text-lime-800 dark:bg-[#29382c] dark:text-[#c7f36b]'>
                        ↗
                    </span>
                    <div>
                        <strong className='block text-sm'>+42%</strong>
                        <small className='text-xs text-stone-500 dark:text-stone-300'>
                            Audience reach
                        </small>
                    </div>
                </div>

                {/* Floating badge: Bottom left */}
                <div className='mt-3 flex flex-col gap-1 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-lg sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 dark:border-white/15 dark:bg-[#202e27] dark:text-white'>
                    <span
                        aria-label='5 out of 5 stars'
                        className='text-xs tracking-widest text-amber-500'
                    >
                        ★★★★★
                    </span>
                    <strong className='text-xs'>People-first, always</strong>
                </div>
            </div>
        </section>
    );
}
