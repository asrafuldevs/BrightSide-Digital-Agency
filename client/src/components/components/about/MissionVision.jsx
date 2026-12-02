import { Compass, Target } from 'lucide-react';
import Eyebrow from '@/components/components/Eyebrow';
import { Card } from '@/components/ui/card';

export default function MissionVision() {
    return (
        <section
            aria-labelledby='mission-vision-title'
            className='border-y border-stone-200 bg-white px-6 py-20 text-stone-900 dark:border-white/10 dark:bg-[#151e18] dark:text-stone-50 lg:px-24 lg:py-28'
        >
            <style>{`
        @keyframes pulseRing {
            0%, 100% {
                transform: scale(1);
                opacity: 0.7;
            }
            50% {
                transform: scale(1.06);
                opacity: 1;
            }
        }
        .mv-pulse {
            animation: pulseRing 4s ease-in-out infinite;
        }
        `}</style>

            <div className='mx-auto max-w-7xl'>
                {/* Header + Custom Animated Compass Visual */}
                <div className='mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-center'>
                    <div className='max-w-2xl'>
                        <Eyebrow>Purpose & direction</Eyebrow>
                        <h2
                            id='mission-vision-title'
                            className='mt-4 mb-4 text-3xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl dark:text-white'
                        >
                            Guided by clear{' '}
                            <span className='text-lime-700 dark:text-[#c7f36b]'>
                                mission and vision.
                            </span>
                        </h2>
                        <p className='m-0 text-base leading-relaxed text-stone-600 dark:text-stone-300'>
                            Every line of code we write and every interface we
                            shape serves a bigger purpose: helping businesses
                            move forward with confidence.
                        </p>
                    </div>

                    {/* Theme-Matched Animated Direction Emblem */}
                    <div
                        aria-hidden='true'
                        className='relative flex h-36 w-36 shrink-0 items-center justify-center self-start rounded-full border border-stone-200 bg-stone-50 dark:border-white/15 dark:bg-[#202f29] lg:self-auto'
                    >
                        <div className='mv-pulse absolute inset-3 rounded-full border border-dashed border-lime-700/40 dark:border-[#c7f36b]/40' />
                        <div className='flex h-20 w-20 flex-col items-center justify-center rounded-full bg-lime-200 text-[#17231f] shadow-sm dark:bg-[#c7f36b]'>
                            <Compass className='h-7 w-7 stroke-[2.2]' />
                            <span className='mt-0.5 text-[10px] font-extrabold tracking-wider uppercase'>
                                North Star
                            </span>
                        </div>
                    </div>
                </div>

                {/* Mission & Vision Cards */}
                <div className='grid grid-cols-1 gap-8 md:grid-cols-2'>
                    {/* Our Mission */}
                    <Card className='rounded-3xl border border-stone-200 bg-stone-50 p-7 text-stone-900 shadow-xs sm:p-9 dark:border-white/12 dark:bg-[#202e27] dark:text-white'>
                        <div className='flex items-center justify-between'>
                            <span className='text-xs font-bold tracking-widest text-lime-700 uppercase dark:text-[#c7f36b]'>
                                01 — Our Mission
                            </span>
                            <span className='grid h-11 w-11 place-items-center rounded-2xl bg-lime-100 text-lime-700 dark:bg-[#c7f36b]/15 dark:text-[#c7f36b]'>
                                <Target className='h-5 w-5' />
                            </span>
                        </div>

                        <h3 className='mt-6 mb-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-white'>
                            Turn bold ideas into measurable digital growth.
                        </h3>

                        <p className='m-0 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300'>
                            Our mission is to empower startups and growing
                            companies with thoughtful UI/UX design, reliable
                            full-stack applications, and honest digital
                            storytelling—removing technical friction so our
                            clients can focus on their customers.
                        </p>
                    </Card>

                    {/* Our Vision */}
                    <Card className='rounded-3xl border border-stone-200 bg-stone-50 p-7 text-stone-900 shadow-xs sm:p-9 dark:border-white/12 dark:bg-[#202e27] dark:text-white'>
                        <div className='flex items-center justify-between'>
                            <span className='text-xs font-bold tracking-widest text-lime-700 uppercase dark:text-[#c7f36b]'>
                                02 — Our Vision
                            </span>
                            <span className='grid h-11 w-11 place-items-center rounded-2xl bg-lime-100 text-lime-700 dark:bg-[#c7f36b]/15 dark:text-[#c7f36b]'>
                                <Compass className='h-5 w-5' />
                            </span>
                        </div>

                        <h3 className='mt-6 mb-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-white'>
                            Set a higher standard for modern creative studios.
                        </h3>

                        <p className='m-0 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300'>
                            We envision a digital landscape where brands don’t
                            have to choose between beautiful design and strong
                            engineering—where every product feels intuitive,
                            accessible, and built to last.
                        </p>
                    </Card>
                </div>
            </div>
        </section>
    );
}
