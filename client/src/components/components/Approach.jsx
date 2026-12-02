import Eyebrow from '@/components/components/Eyebrow';
import { Card } from '@/components/ui/card';

const principles = [
    {
        number: '01',
        title: 'One clear direction',
        description:
            'Every channel and idea should have a reason to be there—and a role in the bigger picture.',
    },
    {
        number: '02',
        title: 'Built with you',
        description:
            'Your goals and perspective shape the work, from the first conversation to what comes next.',
    },
    {
        number: '03',
        title: 'Always learning',
        description:
            'We use what we learn along the way to make thoughtful decisions and keep improving.',
    },
];

export default function Approach() {
    return (
        <section
            aria-labelledby='approach-title'
            className='relative overflow-hidden bg-stone-50 px-6 py-20 text-stone-900 dark:bg-[#17231f] dark:text-stone-50 lg:px-24 lg:py-28'
        >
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

            <div className='mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16'>
                {/* Left: Copy */}
                <div className='lg:col-span-7'>
                    <Eyebrow>The Brightside way</Eyebrow>

                    <h2
                        id='approach-title'
                        className='mt-4 mb-5 max-w-2xl text-4xl font-bold leading-none tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-white'
                    >
                        Good marketing should feel like{' '}
                        <span className='text-lime-700 dark:text-[#c7f36b]'>
                            momentum.
                        </span>
                    </h2>

                    <p className='max-w-xl text-base leading-relaxed text-stone-600 dark:text-stone-300'>
                        Less noise. More direction. We bring the right thinking,
                        creative, and channel expertise together around the
                        goals that matter to your business.
                    </p>

                    <a
                        href='#contact'
                        className='group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-lime-700 hover:text-lime-800 dark:text-[#c7f36b] dark:hover:text-lime-200'
                    >
                        <span>Let’s make progress together</span>
                        <span
                            aria-hidden='true'
                            className='transition-transform duration-150 group-hover:translate-x-1'
                        >
                            →
                        </span>
                    </a>
                </div>

                {/* Right: Circular Orbit Visual */}
                <div
                    aria-label='Strategy, creative, and performance come together to drive growth'
                    className='relative mx-auto grid aspect-square w-full max-w-sm place-items-center lg:col-span-5'
                >
                    {/* Outer ring + dots rotating clockwise */}
                    <div
                        aria-hidden='true'
                        className='orbit-spin-right absolute inset-4 rounded-full border border-lime-700/25 dark:border-[#c7f36b]/30'
                    >
                        <span className='absolute top-[14%] left-[16%] h-3 w-3 rounded-full border-2 border-stone-50 bg-lime-600 dark:border-[#17231f] dark:bg-[#c7f36b]' />
                        <span className='absolute right-[12%] bottom-[22%] h-2.5 w-2.5 rounded-full bg-amber-500 dark:bg-[#ffc2a8]' />
                    </div>

                    {/* Inner dashed ring rotating counter-clockwise */}
                    <div
                        aria-hidden='true'
                        className='orbit-spin-left absolute inset-14 rounded-full border border-dashed border-stone-400/50 dark:border-white/25'
                    />

                    {/* Center circle */}
                    <div className='relative z-10 grid aspect-square w-40 place-content-center justify-items-center gap-1.5 rounded-full border border-lime-700/20 bg-lime-300 text-stone-900 shadow-sm dark:border-white/40 dark:bg-[#c7f36b] dark:text-[#17231f]'>
                        <span
                            aria-hidden='true'
                            className='grid h-7 w-7 place-items-center rounded-lg bg-stone-900/10 text-sm font-extrabold'
                        >
                            B
                        </span>
                        <strong className='text-center text-base leading-tight font-bold'>
                            Good
                            <br />
                            growth
                        </strong>
                    </div>

                    {/* Orbit pills */}
                    <span className='absolute top-[8%] right-[12%] z-20 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 shadow-sm dark:border-white/15 dark:bg-[#27372e] dark:text-white'>
                        Strategy
                    </span>

                    <span className='absolute bottom-[14%] left-[2%] z-20 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 shadow-sm dark:border-white/15 dark:bg-[#27372e] dark:text-white'>
                        Creative
                    </span>

                    <span className='absolute right-0 bottom-[30%] z-20 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 shadow-sm dark:border-white/15 dark:bg-[#27372e] dark:text-white'>
                        Performance
                    </span>

                    {/* Sparkles */}
                    <span
                        aria-hidden='true'
                        className='absolute top-[25%] right-[3%] text-lg text-amber-500 dark:text-[#ffc2a8]'
                    >
                        ✳
                    </span>
                    <span
                        aria-hidden='true'
                        className='absolute right-[32%] bottom-[8%] text-xs text-lime-700 dark:text-[#c7f36b]'
                    >
                        ✳
                    </span>
                </div>

                {/* Bottom 3 Principles */}
                <div className='col-span-full mt-4 grid grid-cols-1 gap-6 border-t border-stone-200 pt-8 dark:border-white/15 md:grid-cols-3'>
                    {principles.map((item) => (
                        <Card
                            key={item.number}
                            className='rounded-none border-0 bg-transparent p-2 text-stone-900 shadow-none dark:text-white'
                        >
                            <span className='text-xs font-bold tracking-wider text-lime-700 dark:text-[#c7f36b]'>
                                {item.number}
                            </span>
                            <h3 className='mt-2 mb-1.5 text-base font-bold text-stone-900 dark:text-white'>
                                {item.title}
                            </h3>
                            <p className='max-w-xs text-sm leading-relaxed text-stone-600 dark:text-stone-300'>
                                {item.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
