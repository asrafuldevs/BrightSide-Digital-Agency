import Eyebrow from '@/components/components/Eyebrow';
import { Button } from '@/components/ui/button';

const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
const yAxis = ['$250k', '$180k', '$110k', '$40k'];

export default function Hero() {
    return (
        <section
            id='home'
            aria-labelledby='hero-title'
            className='relative grid min-h-180 grid-cols-1 items-center gap-12 bg-[radial-gradient(ellipse_at_80%_45%,rgb(91_140_32/22%)_0,transparent_36%),#111813] px-6 py-20 text-[#edf2eb] lg:grid-cols-[0.95fr_1.05fr] lg:px-24'
        >
            {/* Left side: Headline, CTA & Trust */}
            <div id='about' className='max-w-xl'>
                <Eyebrow>Your growth, in good company</Eyebrow>

                <h1
                    id='hero-title'
                    className='mt-5 mb-5 text-5xl font-bold leading-none tracking-[-0.06em] text-[#edf2eb] sm:text-6xl lg:text-7xl'
                >
                    Make your next move{' '}
                    <span className='text-[#8fbd4b]'>your best one.</span>
                </h1>

                <p className='max-w-lg text-base leading-relaxed text-[#aebbb0] sm:text-lg'>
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
                        className='text-sm font-bold text-[#dce8d9] no-underline transition-colors hover:text-[#c7f36b]'
                    >
                        See what we do ↓
                    </a>
                </div>

                <div className='mt-12 flex items-center gap-3'>
                    <div className='flex' aria-hidden='true'>
                        <span className='grid size-8 place-items-center rounded-full border-2 border-[#111813] bg-[#e4d7c5] text-xs font-bold text-[#17231f]'>
                            J
                        </span>
                        <span className='-ml-2 grid size-8 place-items-center rounded-full border-2 border-[#111813] bg-[#cce4bd] text-xs font-bold text-[#17231f]'>
                            M
                        </span>
                        <span className='-ml-2 grid size-8 place-items-center rounded-full border-2 border-[#111813] bg-[#f1cbbd] text-xs font-bold text-[#17231f]'>
                            A
                        </span>
                    </div>

                    <p className='m-0 text-xs leading-normal text-[#96a39a]'>
                        <strong className='text-sm text-[#edf2eb]'>
                            Good people. Great results.
                        </strong>
                        <br />
                        Built around your next big thing.
                    </p>
                </div>
            </div>

            {/* Right side: Campaign Card */}
            <div className='relative mx-auto w-full max-w-xl'>
                <div className='rounded-3xl border border-[#2d3b30] bg-[#1b261e] p-6 shadow-2xl sm:p-8'>
                    <div className='flex items-center justify-between text-xs font-semibold tracking-wider text-[#96a39a]'>
                        <span className='inline-flex items-center gap-2'>
                            <span className='size-2 rounded-full bg-[#8fbd4b]' />
                            LIVE CAMPAIGN
                        </span>
                        <span aria-hidden='true'>•••</span>
                    </div>

                    <div className='mt-6 flex items-end justify-between'>
                        <div>
                            <p className='m-0 text-xs text-[#96a39a]'>
                                Revenue generated
                            </p>
                            <h2 className='mt-1 mb-0 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
                                $248,930
                            </h2>
                        </div>
                        <span className='rounded-full bg-[#263829] px-3 py-1 text-xs font-bold text-[#c7f36b]'>
                            ↗ 18.6%
                        </span>
                    </div>

                    {/* Chart */}
                    <div className='relative mt-6 h-44 pl-10'>
                        <div
                            aria-hidden='true'
                            className='absolute inset-y-0 left-0 flex flex-col justify-between text-[11px] text-[#7f8d83]'
                        >
                            {yAxis.map((item) => (
                                <span key={item}>{item}</span>
                            ))}
                        </div>

                        <svg
                            viewBox='0 0 460 180'
                            role='img'
                            aria-labelledby='hero-chart-title'
                            className='size-full overflow-visible'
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
                                stroke='#2a382d'
                                strokeWidth='1'
                            />
                            <line
                                x1='0'
                                y1='60'
                                x2='460'
                                y2='60'
                                stroke='#2a382d'
                                strokeWidth='1'
                            />
                            <line
                                x1='0'
                                y1='120'
                                x2='460'
                                y2='120'
                                stroke='#2a382d'
                                strokeWidth='1'
                            />
                            <line
                                x1='0'
                                y1='180'
                                x2='460'
                                y2='180'
                                stroke='#2a382d'
                                strokeWidth='1'
                            />

                            <path
                                fill='url(#heroLimeFill)'
                                d='M0 148 C35 136 40 122 76 129 S119 105 153 111 S195 84 230 96 S276 65 307 76 S353 39 383 54 S428 22 460 16 V180 H0Z'
                            />
                            <path
                                fill='none'
                                stroke='#9acb55'
                                strokeLinecap='round'
                                strokeWidth='3'
                                d='M0 148 C35 136 40 122 76 129 S119 105 153 111 S195 84 230 96 S276 65 307 76 S353 39 383 54 S428 22 460 16'
                            />
                            <circle cx='460' cy='16' r='5' fill='#c7f36b' />
                        </svg>
                    </div>

                    <div
                        aria-hidden='true'
                        className='mt-2 ml-10 flex justify-between text-[11px] font-semibold text-[#7f8d83]'
                    >
                        {months.map((m) => (
                            <span key={m}>{m}</span>
                        ))}
                    </div>

                    <div className='mt-6 flex items-center justify-between border-t border-[#2a382d] pt-4 text-xs text-[#96a39a]'>
                        <span className='inline-flex items-center gap-2'>
                            <span className='size-2 rounded-full bg-[#9acb55]' />
                            Campaign performance
                        </span>
                        <span>Last 6 months ⌄</span>
                    </div>
                </div>

                {/* Floating badge: Top right */}
                <div className='mt-4 flex items-center gap-3 rounded-2xl border border-white/80 bg-white px-4 py-3 text-[#17231f] shadow-lg sm:absolute sm:-top-4 sm:-right-6 sm:mt-0'>
                    <span className='grid size-8 place-items-center rounded-lg bg-[#eff8e4] text-sm font-bold text-[#4e8522]'>
                        ↗
                    </span>
                    <div>
                        <strong className='block text-sm'>+42%</strong>
                        <small className='text-xs text-[#647068]'>
                            Audience reach
                        </small>
                    </div>
                </div>

                {/* Floating badge: Bottom left */}
                <div className='mt-3 flex flex-col gap-1 rounded-2xl border border-white/80 bg-white px-4 py-3 text-[#17231f] shadow-lg sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0'>
                    <span
                        aria-label='5 out of 5 stars'
                        className='text-xs tracking-widest text-[#e7ae3c]'
                    >
                        ★★★★★
                    </span>
                    <strong className='text-xs'>People-first, always</strong>
                </div>
            </div>
        </section>
    );
}
