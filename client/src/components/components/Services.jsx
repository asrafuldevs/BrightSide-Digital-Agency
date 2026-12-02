import Eyebrow from '@/components/components/Eyebrow';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from '@/components/ui/card';
import { Megaphone, Search, Sparkles } from 'lucide-react';
import { Link } from 'react-router';

const services = [
    {
        number: '01',
        title: 'Search that gets you found.',
        description:
            'Build lasting visibility and bring the right people to your door with a smarter search strategy.',
        tags: ['SEO', 'Paid search', 'Analytics'],
        linkLabel: 'Explore search',
        to: 'contact',
        icon: Search,
        iconClasses:
            'bg-lime-100 text-lime-700 dark:bg-[#c7f36b]/15 dark:text-[#c7f36b]',
    },
    {
        number: '02',
        title: 'Campaigns made to move.',
        description:
            'Turn good ideas into focused campaigns that reach people, earn attention, and drive action.',
        tags: ['Paid social', 'Creative', 'Optimization'],
        linkLabel: 'Explore campaigns',
        to: 'contact',
        icon: Megaphone,
        iconClasses:
            'bg-orange-100 text-orange-700 dark:bg-[#ffc2a8]/15 dark:text-[#ffc2a8]',
    },
    {
        number: '03',
        title: 'Content people connect with.',
        description:
            'Show up with a distinct voice and thoughtful content that makes your brand worth following.',
        tags: ['Social', 'Content', 'Brand voice'],
        linkLabel: 'Explore content',
        to: 'contact',
        icon: Sparkles,
        iconClasses:
            'bg-sky-100 text-sky-700 dark:bg-[#a7d8ff]/15 dark:text-[#a7d8ff]',
    },
];

export default function Services() {
    return (
        <section
            id='services'
            aria-labelledby='services-title'
            className='bg-white px-6 py-20 text-stone-900 dark:bg-[#17231f] dark:text-white lg:px-24 lg:py-28'
        >
            <div className='mx-auto max-w-7xl'>
                {/* Header */}
                <div className='mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end'>
                    <div className='max-w-2xl'>
                        <Eyebrow>What we do best</Eyebrow>

                        <h2
                            id='services-title'
                            className='mt-3 mb-0 text-4xl font-bold leading-none tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-white'
                        >
                            Everything clicks when{' '}
                            <span className='text-lime-700 dark:text-[#c7f36b]'>
                                it works together.
                            </span>
                        </h2>
                    </div>

                    <p className='m-0 max-w-sm text-base leading-relaxed text-stone-600 dark:text-stone-300'>
                        A connected team for the channels that move your
                        business forward—from the first impression to the next
                        customer.
                    </p>
                </div>

                {/* Service Cards */}
                <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
                    {services.map((service) => {
                        const IconComponent = service.icon;

                        return (
                            <Card
                                key={service.number}
                                className='group flex min-h-80 flex-col rounded-2xl border border-stone-200 bg-stone-50 p-6 text-stone-900 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-lime-600/50 hover:shadow-md dark:border-white/10 dark:bg-[#202e27] dark:text-white dark:shadow-none dark:hover:border-[#c7f36b]/45 sm:p-8'
                            >
                                <CardHeader className='flex-row items-center justify-between space-y-0 p-0'>
                                    <span className='text-xs font-bold tracking-widest text-stone-400 dark:text-[#96a39a]'>
                                        {service.number}
                                    </span>

                                    <span
                                        aria-hidden='true'
                                        className={`grid h-12 w-12 place-items-center rounded-xl transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105 ${service.iconClasses}`}
                                    >
                                        <IconComponent className='h-6 w-6' />
                                    </span>
                                </CardHeader>

                                <CardContent className='p-0'>
                                    <h3 className='mt-8 mb-3 text-xl font-bold leading-snug tracking-tight text-stone-900 sm:text-2xl dark:text-white'>
                                        {service.title}
                                    </h3>

                                    <p className='m-0 text-sm leading-relaxed text-stone-600 dark:text-stone-300'>
                                        {service.description}
                                    </p>

                                    <ul
                                        aria-label={`${service.title} tags`}
                                        className='mt-5 mb-6 flex list-none flex-wrap gap-2 p-0'
                                    >
                                        {service.tags.map((tag) => (
                                            <li key={tag}>
                                                <Badge
                                                    variant='outline'
                                                    className='rounded-full border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700 dark:border-white/10 dark:bg-white/5 dark:text-[#d3ddd5]'
                                                >
                                                    {tag}
                                                </Badge>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>

                                <CardFooter className='mt-auto mb-4 border-t border-stone-200 p-0 pt-4 dark:border-white/10 bg-transparent dark:bg-transparent'>
                                    <Link
                                        to={service.to}
                                        className='inline-flex w-full items-center justify-between text-sm font-semibold text-lime-700 no-underline hover:text-lime-800 dark:text-[#c7f36b] dark:hover:text-lime-200'
                                    >
                                        <span>{service.linkLabel}</span>
                                        <span
                                            aria-hidden='true'
                                            className='transition-transform duration-150 group-hover:translate-x-1 group-hover:-translate-y-0.5'
                                        >
                                            ↗
                                        </span>
                                    </Link>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>

                {/* Footer */}
                <div className='mt-10 flex flex-col items-start justify-between gap-4 border-t border-stone-200 pt-6 dark:border-white/10 sm:flex-row sm:items-center'>
                    <p className='m-0 text-sm text-stone-600 dark:text-[#aeb9b1]'>
                        One team. One clear direction.{' '}
                        <span className='font-bold text-stone-900 dark:text-white'>
                            More room to grow.
                        </span>
                    </p>

                    <a
                        href='#contact'
                        className='group inline-flex items-center gap-2 text-sm font-semibold text-lime-700 no-underline hover:text-lime-800 dark:text-[#c7f36b] dark:hover:text-lime-200'
                    >
                        <span>Let’s find your next move</span>
                        <span
                            aria-hidden='true'
                            className='transition-transform duration-150 group-hover:translate-x-1'
                        >
                            →
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
}
