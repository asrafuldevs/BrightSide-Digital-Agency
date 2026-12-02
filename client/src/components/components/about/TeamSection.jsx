import Eyebrow from '@/components/components/Eyebrow';
import { Code2, FileText, Palette, Server, Smartphone } from 'lucide-react';
import { useState } from 'react';

// Edit team members, roles, notes, stack and photo URLs directly here
const teamMembers = [
    {
        name: 'Nadia Rahman',
        role: 'UI/UX Designer',
        note: 'Clean flows & intuitive interfaces.',
        stack: ['Figma', 'Prototyping', 'Design systems', 'User research'],
        photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
        icon: Palette,
    },
    {
        name: 'Tanvir Ahmed',
        role: 'App Developer',
        note: 'Smooth mobile apps built for speed.',
        stack: ['React Native', 'Flutter', 'Android', 'iOS'],
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80',
        icon: Smartphone,
    },
    {
        name: 'Ariful Islam',
        role: 'Backend Developer',
        note: 'Scalable APIs & solid databases.',
        stack: ['Node.js', 'NestJS', 'PostgreSQL', 'Docker'],
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
        icon: Server,
    },
    {
        name: 'Sadia Chowdhury',
        role: 'Content Developer',
        note: 'Clear copy & stories that connect.',
        stack: ['Copywriting', 'SEO', 'Bangla & English', 'Social media'],
        photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80',
        icon: FileText,
    },
    {
        name: 'Rafiul Hasan',
        role: 'Frontend & Brand Designer',
        note: 'Crisp web craft & visual identity.',
        stack: ['React', 'Tailwind CSS', 'Branding', 'Motion'],
        photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80',
        icon: Code2,
    },
];

export default function TeamSection() {
    const [active, setActive] = useState(0);

    return (
        <section
            aria-labelledby='team-title'
            className='bg-stone-50 px-6 py-20 text-stone-900 dark:bg-[#17231f] dark:text-stone-50 lg:px-24 lg:py-28'
        >
            <div className='mx-auto max-w-7xl'>
                {/* Header */}
                <div className='mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end'>
                    <div className='max-w-2xl'>
                        <Eyebrow>Our team</Eyebrow>
                        <h2
                            id='team-title'
                            className='mt-4 mb-0 text-3xl font-bold leading-none tracking-tight text-stone-900 sm:text-5xl dark:text-white'
                        >
                            The specialists behind{' '}
                            <span className='text-lime-700 dark:text-[#c7f36b]'>
                                every build.
                            </span>
                        </h2>
                    </div>

                    <p className='m-0 max-w-md text-base leading-relaxed text-stone-600 dark:text-stone-300'>
                        Design, apps, backend, and content creators working
                        closely together from concept to launch.
                    </p>
                </div>

                {/* One roster: every person is a panel. The active panel opens
                    to show who they are, what they do and what they build with. */}
                <div className='flex flex-col gap-3 lg:flex-row lg:gap-4'>
                    {teamMembers.map((member, index) => {
                        const RoleIcon = member.icon;
                        const isActive = index === active;

                        return (
                            <button
                                key={member.name}
                                type='button'
                                aria-expanded={isActive}
                                aria-label={`${member.name}, ${member.role}`}
                                onClick={() => setActive(index)}
                                onMouseEnter={() => setActive(index)}
                                onFocus={() => setActive(index)}
                                className={`relative block w-full cursor-pointer overflow-hidden rounded-3xl border p-0 text-left transition-[flex-grow,height,border-color] duration-500 ease-out outline-none focus-visible:ring-2 focus-visible:ring-lime-600 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 motion-reduce:transition-none dark:focus-visible:ring-[#c7f36b] dark:focus-visible:ring-offset-[#17231f] lg:h-[30rem] ${
                                    isActive
                                        ? 'h-[27rem] border-lime-600 lg:flex-[4_1_0%] dark:border-[#c7f36b]/70'
                                        : 'h-20 border-stone-200 hover:border-lime-600/60 lg:flex-[1_1_0%] dark:border-white/10 dark:hover:border-[#c7f36b]/40'
                                }`}
                            >
                                {/* Photo */}
                                <img
                                    src={member.photo}
                                    alt=''
                                    loading='lazy'
                                    className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 motion-reduce:transition-none ${
                                        isActive
                                            ? 'scale-100 opacity-100 grayscale-0'
                                            : 'scale-110 opacity-70 grayscale'
                                    }`}
                                />

                                {/* Shade for text legibility */}
                                <span
                                    aria-hidden='true'
                                    className={`absolute inset-0 transition-opacity duration-500 ${
                                        isActive
                                            ? 'bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent opacity-100'
                                            : 'bg-stone-950/55 opacity-100'
                                    }`}
                                />

                                {/* Collapsed state: just the role, so you can scan the whole team */}
                                <span
                                    className={`absolute inset-0 flex items-center gap-4 px-5 transition-opacity duration-300 lg:flex-col lg:justify-between lg:gap-0 lg:px-0 lg:py-6 ${
                                        isActive
                                            ? 'pointer-events-none opacity-0'
                                            : 'opacity-100 delay-200'
                                    }`}
                                >
                                    <span className='grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#c7f36b] text-[#17231f]'>
                                        <RoleIcon className='h-4 w-4' />
                                    </span>

                                    <span className='flex flex-col lg:hidden'>
                                        <span className='text-sm font-bold text-white'>
                                            {member.name}
                                        </span>
                                        <span className='text-xs font-medium text-stone-300'>
                                            {member.role}
                                        </span>
                                    </span>

                                    <span className='hidden rotate-180 text-sm font-semibold tracking-wide whitespace-nowrap text-white [writing-mode:vertical-rl] lg:block'>
                                        {member.role}
                                    </span>
                                </span>

                                {/* Expanded state: full details */}
                                <span
                                    className={`absolute inset-x-0 bottom-0 flex flex-col p-6 transition-opacity duration-300 sm:p-8 lg:w-[30rem] ${
                                        isActive
                                            ? 'opacity-100 delay-300'
                                            : 'pointer-events-none opacity-0'
                                    }`}
                                >
                                    <span className='mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#c7f36b] py-1 pr-3 pl-1.5 text-xs font-bold text-[#17231f]'>
                                        <RoleIcon className='h-3.5 w-3.5' />
                                        {member.role}
                                    </span>

                                    <span className='block text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl'>
                                        {member.name}
                                    </span>

                                    <span className='mt-2 block max-w-sm text-base leading-relaxed text-stone-200'>
                                        {member.note}
                                    </span>

                                    <span className='mt-5 flex flex-wrap gap-2'>
                                        {member.stack.map((item) => (
                                            <span
                                                key={item}
                                                className='rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm'
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
