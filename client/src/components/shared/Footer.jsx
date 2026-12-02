import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
    ArrowUp,
    ArrowUpRight,
    AtSign,
    Briefcase,
    Camera,
    Globe,
    Mail,
    MapPin,
} from 'lucide-react';
import { Link } from 'react-router';

const exploreLinks = [
    { label: 'Our services', href: '#services' },
    { label: 'How we work', href: '#work' },
    { label: 'Our impact', href: '#results' },
    { label: 'FAQs', href: '#faq' },
];

const companyLinks = [
    { label: 'About Brightside', href: '#about' },
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms of Service', href: '#terms' },
];

const socialLinks = [
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: Briefcase },
    { name: 'Twitter / X', href: 'https://x.com', icon: AtSign },
    { name: 'Instagram', href: 'https://instagram.com', icon: Camera },
    { name: 'Website / Portfolio', href: 'https://dribbble.com', icon: Globe },
];

export default function Footer() {
    return (
        <footer
            id='contact'
            className='relative overflow-hidden border-t border-stone-200 bg-stone-50 px-6 pt-20 pb-8 text-stone-900 dark:border-white/10 dark:bg-[#17231f] dark:text-white lg:px-24 lg:pt-24'
        >
            <div className='mx-auto max-w-7xl'>
                {/* Top Main Grid */}
                <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8'>
                    {/* Column 1: Brand + Social Icons (4 cols) */}
                    <div className='lg:col-span-4'>
                        <Link
                            to='/'
                            aria-label='Brightside Digital home'
                            className='inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-stone-900 no-underline dark:text-[#f1f5ee]'
                        >
                            <span
                                aria-hidden='true'
                                className='grid h-8 w-8 place-items-center rounded-xl bg-[#c7f36b] text-base font-extrabold text-[#17231f]'
                            >
                                B
                            </span>
                            <span>
                                brightside
                                <span className='text-lime-700 dark:text-[#6a9c24]'>
                                    .
                                </span>
                            </span>
                        </Link>

                        <p className='mt-5 mb-6 max-w-xs text-sm leading-relaxed text-stone-600 dark:text-[#aeb9b1]'>
                            Clear strategy. Thoughtful creative. Digital
                            marketing built around meaningful growth.
                        </p>

                        {/* Availability Status Badge */}
                        <div className='mb-6 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 dark:border-white/10 dark:bg-white/5 dark:text-[#dce8d9]'>
                            <span className='h-2 w-2 rounded-full bg-lime-600 dark:bg-[#c7f36b]' />
                            <span>Taking on new partners for 2026</span>
                        </div>

                        {/* Social Icons */}
                        <div className='flex items-center gap-2.5'>
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target='_blank'
                                        rel='noreferrer'
                                        aria-label={social.name}
                                        className='grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white text-stone-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-600 hover:bg-[#c7f36b] hover:text-[#17231f] dark:border-white/15 dark:bg-[#1f2e28] dark:text-[#c8d3cb] dark:hover:border-[#c7f36b] dark:hover:bg-[#c7f36b] dark:hover:text-[#17231f]'
                                    >
                                        <Icon className='h-4 w-4' />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Column 2: Explore Links (2 cols) */}
                    <nav
                        aria-label='Footer navigation'
                        className='lg:col-span-2'
                    >
                        <p className='mb-4 text-xs font-bold tracking-wider text-lime-700 uppercase dark:text-[#c7f36b]'>
                            Explore
                        </p>
                        <ul className='m-0 flex list-none flex-col gap-3 p-0'>
                            {exploreLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className='inline-block text-sm text-stone-600 no-underline transition-all duration-150 hover:translate-x-1 hover:text-lime-700 dark:text-[#b8c2ba] dark:hover:text-[#c7f36b]'
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Column 3: Company & Contact Info (2 cols) */}
                    <div className='lg:col-span-2'>
                        <p className='mb-4 text-xs font-bold tracking-wider text-lime-700 uppercase dark:text-[#c7f36b]'>
                            Company
                        </p>
                        <ul className='m-0 flex list-none flex-col gap-3 p-0'>
                            {companyLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.to}
                                        className='inline-block text-sm text-stone-600 no-underline transition-all duration-150 hover:translate-x-1 hover:text-lime-700 dark:text-[#b8c2ba] dark:hover:text-[#c7f36b]'
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className='mt-6 flex items-start gap-2 text-xs leading-relaxed text-stone-500 dark:text-[#96a39a]'>
                            <MapPin className='mt-0.5 h-4 w-4 shrink-0 text-lime-700 dark:text-[#c7f36b]' />
                            <span>Remote-first agency working worldwide</span>
                        </div>
                    </div>

                    {/* Column 4: Highlighted CTA Card (4 cols) */}
                    <div className='lg:col-span-4'>
                        <Card className='rounded-3xl border border-stone-200 bg-white p-6 text-stone-900 shadow-sm sm:p-7 dark:border-white/12 dark:bg-[#202f29]/90 dark:text-white dark:shadow-xl'>
                            <p className='m-0 text-xs font-bold tracking-wider text-lime-700 uppercase dark:text-[#c7f36b]'>
                                Ready when you are
                            </p>

                            <h2 className='mt-3 mb-2 text-2xl font-bold leading-tight tracking-tight text-stone-900 sm:text-3xl dark:text-[#f1f5ee]'>
                                Let’s make something happen.
                            </h2>

                            <p className='mb-6 text-xs leading-relaxed text-stone-600 dark:text-[#aeb9b1]'>
                                Have a project in mind or want to explore how we
                                can grow your brand? Drop us a line.
                            </p>

                            <div className='flex flex-col gap-3 sm:flex-row lg:flex-col'>
                                <Button
                                    asChild
                                    className='h-11 w-full rounded-full bg-[#c7f36b] px-5 text-sm font-bold text-[#17231f] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#b6e651]'
                                >
                                    <a href='mailto:hello@brightside.digital?subject=Let%27s%20talk%20growth'>
                                        Start a conversation →
                                    </a>
                                </Button>

                                <a
                                    href='mailto:hello@brightside.digital'
                                    className='group inline-flex items-center justify-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-4 py-2.5 text-xs font-semibold text-stone-800 no-underline transition-colors hover:border-lime-600 hover:text-lime-700 dark:border-white/12 dark:bg-white/5 dark:text-[#dce8d9] dark:hover:border-[#c7f36b]/50 dark:hover:text-[#c7f36b]'
                                >
                                    <Mail className='h-4 w-4 text-lime-700 dark:text-[#c7f36b]' />
                                    <span>hello@brightside.digital</span>
                                    <ArrowUpRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                                </a>
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className='mt-16 flex flex-col items-start justify-between gap-4 border-t border-stone-200 pt-6 dark:border-white/12 sm:flex-row sm:items-center'>
                    <p className='m-0 text-xs text-stone-500 dark:text-[#96a39a]'>
                        © 2026 Brightside Digital. All rights reserved.
                    </p>

                    <a
                        href='#home'
                        className='group inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-xs font-medium text-stone-700 no-underline transition-colors hover:border-lime-600 hover:text-lime-700 dark:border-white/12 dark:bg-white/5 dark:text-[#dce8d9] dark:hover:border-[#c7f36b] dark:hover:text-[#c7f36b]'
                    >
                        <span>Back to top</span>
                        <ArrowUp className='h-4 w-4 text-lime-700 transition-transform duration-150 group-hover:-translate-y-0.5 dark:text-[#c7f36b]' />
                    </a>
                </div>
            </div>
        </footer>
    );
}
