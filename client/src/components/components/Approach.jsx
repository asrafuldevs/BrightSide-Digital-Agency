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
            className='relative overflow-hidden bg-[radial-gradient(ellipse_at_82%_25%,rgb(91_140_32/22%),transparent_30%),#17231f] px-6 py-20 text-white lg:px-24 lg:py-28'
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

            <div className='mx-auto grid max-w-287.5 grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16'>
                {/* Left: Copy */}
                <div>
                    <Eyebrow>The Brightside way</Eyebrow>

                    <h2
                        id='approach-title'
                        className='mt-4 mb-4 max-w-162.5 text-[clamp(2.7rem,5vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.075em] text-white'
                    >
                        Good marketing should feel like{' '}
                        <span className='text-[#c7f36b]'>momentum.</span>
                    </h2>

                    <p className='m-0 max-w-127.5 text-[0.96rem] leading-[1.75] text-[#b0bbb3]'>
                        Less noise. More direction. We bring the right thinking,
                        creative, and channel expertise together around the
                        goals that matter to your business.
                    </p>

                    <a
                        href='#contact'
                        className='group mt-6 inline-flex items-center gap-3 text-[0.86rem] font-bold text-[#c7f36b] no-underline'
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
                    className='relative mx-auto grid aspect-square w-full max-w-95 place-items-center'
                >
                    {/* Outer ring + dots rotating clockwise  */}
                    <div
                        aria-hidden='true'
                        className='orbit-spin-right absolute inset-[6%] rounded-full border border-[#c7f36b]/30'
                    >
                        <span className='absolute top-[14%] left-[16%] size-3 rounded-full border-2 border-[#17231f] bg-[#c7f36b] shadow-[0_0_12px_rgb(199_243_107/60%)]' />
                        <span className='absolute right-[12%] bottom-[22%] size-2.5 rounded-full bg-[#ffc2a8] shadow-[0_0_10px_rgb(255_194_168/50%)]' />
                    </div>

                    {/* Inner dashed ring rotating counter-clockwise  */}
                    <div
                        aria-hidden='true'
                        className='orbit-spin-left absolute inset-[20%] rounded-full border border-dashed border-white/25'
                    />

                    {/* Center lime circle */}
                    <div className='relative z-10 grid aspect-square w-[42%] place-content-center justify-items-center gap-1.5 rounded-full border border-white/50 bg-[radial-gradient(circle_at_30%_25%,#e1ff9f,#c7f36b_65%)] text-[#17231f] shadow-[0_0_60px_rgb(199_243_107/22%)]'>
                        <span
                            aria-hidden='true'
                            className='grid size-7 place-items-center rounded-lg bg-[#17231f]/10 text-sm font-extrabold'
                        >
                            B
                        </span>
                        <strong className='text-center text-base leading-none tracking-[-0.04em] sm:text-lg'>
                            Good
                            <br />
                            growth
                        </strong>
                    </div>

                    {/* Orbit pills */}
                    <span className='absolute top-[8%] right-[14%] z-20 rounded-full border border-white/15 bg-[#27372e] px-3.5 py-1.5 text-xs font-bold text-white shadow-md'>
                        Strategy
                    </span>

                    <span className='absolute bottom-[14%] left-[2%] z-20 rounded-full border border-white/15 bg-[#27372e] px-3.5 py-1.5 text-xs font-bold text-white shadow-md'>
                        Creative
                    </span>

                    <span className='absolute right-0 bottom-[30%] z-20 rounded-full border border-white/15 bg-[#27372e] px-3.5 py-1.5 text-xs font-bold text-white shadow-md'>
                        Performance
                    </span>

                    {/* Sparkles */}
                    <span
                        aria-hidden='true'
                        className='absolute top-[25%] right-[3%] text-lg text-[#ffc2a8]'
                    >
                        ✳
                    </span>
                    <span
                        aria-hidden='true'
                        className='absolute right-[32%] bottom-[8%] text-xs text-[#c7f36b]'
                    >
                        ✳
                    </span>
                </div>

                {/* Bottom 3 Principles */}
                <div className='col-span-full mt-4 grid grid-cols-1 gap-6 border-t border-white/15 pt-7 md:grid-cols-3'>
                    {principles.map((item) => (
                        <Card
                            key={item.number}
                            className='rounded-none border-0 bg-transparent p-3 pr-4 text-white shadow-none'
                        >
                            <span className='text-[0.65rem] font-bold tracking-widest text-[#c7f36b]'>
                                {item.number}
                            </span>
                            <h3 className='mt-2.5 mb-1.5 text-base font-bold tracking-tight text-white'>
                                {item.title}
                            </h3>
                            <p className='m-0 max-w-72.5 text-[0.78rem] leading-[1.65] text-[#aeb9b1]'>
                                {item.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
