import { CheckCircle2, Layers, Sparkles, Users } from 'lucide-react';
import Eyebrow from '@/components/components/Eyebrow';
import { Card } from '@/components/ui/card';

const highlights = [
    {
        title: 'Strategy before pixels',
        description:
            'We understand your audience and business model first, then design and build what actually converts.',
        icon: Layers,
    },
    {
        title: 'Specialists, not middlemen',
        description:
            'You collaborate directly with the designers, developers, and strategists crafting your product.',
        icon: Users,
    },
    {
        title: 'Built for long-term scale',
        description:
            'Clean code, modular design systems, and measurable campaigns that grow alongside your brand.',
        icon: Sparkles,
    },
];

const stats = [
    { value: '45+', label: 'Digital products launched' },
    { value: '98%', label: 'Client satisfaction rate' },
    { value: '5', label: 'Core specialist disciplines' },
];

export default function AboutHero() {
    return (
        <section
            aria-labelledby='about-hero-title'
            className='bg-stone-50 px-6 py-20 text-stone-900 dark:bg-[#17231f] dark:text-stone-50 lg:px-24 lg:py-28'
        >
            <div className='mx-auto max-w-7xl'>
                {/* Top Intro Grid */}
                <div className='grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16'>
                    <div className='lg:col-span-7'>
                        <Eyebrow>About Brightside</Eyebrow>

                        <h1
                            id='about-hero-title'
                            className='mt-4 mb-6 text-4xl font-bold leading-none tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-white'
                        >
                            A focused digital agency built around{' '}
                            <span className='text-lime-700 dark:text-[#c7f36b]'>
                                craft and clarity.
                            </span>
                        </h1>

                        <p className='max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300'>
                            Brightside Digital brings design, engineering, and
                            growth marketing under one roof. We partner with
                            ambitious brands to turn complex ideas into fast
                            apps, memorable interfaces, and campaigns people
                            genuinely connect with.
                        </p>

                        {/* Key Stats Row */}
                        <div className='mt-10 grid grid-cols-3 gap-6 border-t border-stone-200 pt-8 dark:border-white/10'>
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className='m-0 text-2xl font-extrabold tracking-tight text-lime-700 sm:text-3xl dark:text-[#c7f36b]'>
                                        {stat.value}
                                    </p>
                                    <p className='mt-1 mb-0 text-xs font-medium text-stone-600 sm:text-sm dark:text-stone-400'>
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side Story Card */}
                    <div className='lg:col-span-5'>
                        <Card className='rounded-3xl border border-stone-200 bg-white p-6 text-stone-900 shadow-sm sm:p-8 dark:border-white/12 dark:bg-[#202f29] dark:text-white'>
                            <span className='inline-flex w-fit items-center gap-2 rounded-full border border-lime-700/20 bg-lime-100 px-3 py-1 text-xs font-bold text-lime-800 dark:border-[#c7f36b]/25 dark:bg-[#c7f36b]/15 dark:text-[#c7f36b]'>
                                Who we are
                            </span>

                            <h2 className='mt-4 mb-3 text-2xl font-bold tracking-tight text-stone-900 dark:text-white'>
                                Small team. Sharp execution.
                            </h2>

                            <p className='text-sm leading-relaxed text-stone-600 dark:text-stone-300'>
                                Instead of bloated layers and slow handoffs, our
                                studio runs as a tight unit of hands-on
                                creators. Every project gets direct attention
                                from ideation to launch.
                            </p>

                            <ul className='mt-6 space-y-3 border-t border-stone-200 pt-5 text-sm text-stone-700 dark:border-white/10 dark:text-stone-200'>
                                <li className='flex items-center gap-2.5'>
                                    <CheckCircle2 className='h-4 w-4 shrink-0 text-lime-700 dark:text-[#c7f36b]' />
                                    <span>
                                        Transparent weekly progress updates
                                    </span>
                                </li>
                                <li className='flex items-center gap-2.5'>
                                    <CheckCircle2 className='h-4 w-4 shrink-0 text-lime-700 dark:text-[#c7f36b]' />
                                    <span>
                                        Modern web, mobile, and brand systems
                                    </span>
                                </li>
                                <li className='flex items-center gap-2.5'>
                                    <CheckCircle2 className='h-4 w-4 shrink-0 text-lime-700 dark:text-[#c7f36b]' />
                                    <span>
                                        Dedicated post-launch support & growth
                                    </span>
                                </li>
                            </ul>
                        </Card>
                    </div>
                </div>

                {/* Bottom 3 Core Pillars */}
                <div className='mt-16 grid grid-cols-1 gap-6 md:grid-cols-3'>
                    {highlights.map((item) => {
                        const IconComponent = item.icon;
                        return (
                            <Card
                                key={item.title}
                                className='rounded-2xl border border-stone-200 bg-white p-6 text-stone-900 shadow-xs dark:border-white/10 dark:bg-[#202e27] dark:text-white'
                            >
                                <div className='grid h-11 w-11 place-items-center rounded-xl bg-lime-100 text-lime-700 dark:bg-[#c7f36b]/15 dark:text-[#c7f36b]'>
                                    <IconComponent className='h-5 w-5' />
                                </div>
                                <h3 className='mt-5 mb-2 text-lg font-bold text-stone-900 dark:text-white'>
                                    {item.title}
                                </h3>
                                <p className='m-0 text-sm leading-relaxed text-stone-600 dark:text-stone-300'>
                                    {item.description}
                                </p>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
