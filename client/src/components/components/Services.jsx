import Eyebrow from '@/components/components/Eyebrow';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from '@/components/ui/card';
import { Megaphone, Search, Sparkles } from 'lucide-react';

const services = [
    {
        number: '01',
        title: 'Search that gets you found.',
        description:
            'Build lasting visibility and bring the right people to your door with a smarter search strategy.',
        tags: ['SEO', 'Paid search', 'Analytics'],
        linkLabel: 'Explore search',
        href: '#contact',
        icon: Search,
        iconClasses: 'bg-[#c7f36b]/12 text-[#c7f36b]',
    },
    {
        number: '02',
        title: 'Campaigns made to move.',
        description:
            'Turn good ideas into focused campaigns that reach people, earn attention, and drive action.',
        tags: ['Paid social', 'Creative', 'Optimization'],
        linkLabel: 'Explore campaigns',
        href: '#contact',
        icon: Megaphone,
        iconClasses: 'bg-[#ffc2a8]/12 text-[#ffc2a8]',
    },
    {
        number: '03',
        title: 'Content people connect with.',
        description:
            'Show up with a distinct voice and thoughtful content that makes your brand worth following.',
        tags: ['Social', 'Content', 'Brand voice'],
        linkLabel: 'Explore content',
        href: '#contact',
        icon: Sparkles,
        iconClasses: 'bg-[#a7d8ff]/12 text-[#a7d8ff]',
    },
];

export default function Services() {
    return (
        <section
            id='services'
            aria-labelledby='services-title'
            className='relative overflow-hidden bg-[radial-gradient(ellipse_at_92%_10%,rgb(91_140_32/22%),transparent_32%),#17231f] px-6 py-20 text-white lg:px-24 lg:py-28'
        >
            <div className='mx-auto max-w-7xl'>
                {/* Header */}
                <div className='mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end'>
                    <div className='max-w-172.5'>
                        <Eyebrow>What we do best</Eyebrow>

                        <h2
                            id='services-title'
                            className='mt-3 mb-0 text-[clamp(2.4rem,4.5vw,4.2rem)] font-bold leading-none tracking-[-0.07em] text-white'
                        >
                            Everything clicks when{' '}
                            <span className='text-[#c7f36b]'>
                                it works together.
                            </span>
                        </h2>
                    </div>

                    <p className='m-0 max-w-85 text-[0.95rem] leading-[1.7] text-[#b0bbb3]'>
                        A connected team for the channels that move your
                        business forward—from the first impression to the next
                        customer.
                    </p>
                </div>

                {/* Service Cards */}
                <div className='grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'>
                    {services.map((service) => {
                        const IconComponent = service.icon;

                        return (
                            <Card
                                key={service.number}
                                className='group flex min-h-87.5 flex-col rounded-[1.1rem] border border-white/10 bg-[#202e27] p-6 text-white shadow-none transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1.5 hover:border-[#c7f36b]/45 hover:shadow-[0_18px_40px_rgb(0_0_0/17%)] sm:p-8'
                            >
                                <CardHeader className='flex-row items-center justify-between space-y-0 p-0'>
                                    <span className='text-[0.67rem] font-bold tracking-widest text-[#96a39a]'>
                                        {service.number}
                                    </span>

                                    <span
                                        aria-hidden='true'
                                        className={`grid size-12 place-items-center rounded-[0.9rem] transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105 ${service.iconClasses}`}
                                    >
                                        <IconComponent className='size-6' />
                                    </span>
                                </CardHeader>

                                <CardContent className='p-0'>
                                    <h3 className='mt-8 mb-3 text-[clamp(1.3rem,2vw,1.65rem)] font-bold leading-[1.15] tracking-[-0.045em] text-white'>
                                        {service.title}
                                    </h3>

                                    <p className='m-0 text-[0.86rem] leading-[1.65] text-[#b0bbb3]'>
                                        {service.description}
                                    </p>

                                    <ul
                                        aria-label={`${service.title} tags`}
                                        className='mt-5 mb-6 flex flex-wrap gap-2 p-0 list-none'
                                    >
                                        {service.tags.map((tag) => (
                                            <li key={tag}>
                                                <Badge
                                                    variant='outline'
                                                    className='rounded-full border-white/10 bg-white/6 px-2.5 py-1 text-[0.64rem] font-normal text-[#d3ddd5]'
                                                >
                                                    {tag}
                                                </Badge>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>

                                <CardFooter className='mt-auto mb-4 border-t border-white/12 p-0 pt-4'>
                                    <a
                                        href={service.href}
                                        className='inline-flex w-full items-center justify-between text-[0.78rem] font-bold text-[#c7f36b] no-underline'
                                    >
                                        <span>{service.linkLabel}</span>
                                        <span
                                            aria-hidden='true'
                                            className='transition-transform duration-150 group-hover:translate-x-1 group-hover:-translate-y-0.5'
                                        >
                                            ↗
                                        </span>
                                    </a>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>

                {/* Footer */}
                <div className='mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
                    <p className='m-0 text-[0.82rem] text-[#aeb9b1]'>
                        One team. One clear direction.{' '}
                        <span className='font-bold text-white'>
                            More room to grow.
                        </span>
                    </p>

                    <a
                        href='#contact'
                        className='group inline-flex items-center gap-3 text-[0.82rem] font-bold text-[#c7f36b] no-underline'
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
