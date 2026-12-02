import Eyebrow from '@/components/components/Eyebrow';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
    {
        question: 'What kind of businesses do you work with?',
        answer: 'We work with ambitious teams looking for a thoughtful, hands-on approach to digital marketing. Tell us about your goals and we can see whether we’re a good fit.',
    },
    {
        question: 'Can I work with you on just one service?',
        answer: 'Absolutely. We can focus on a specific need—like search, paid campaigns, or content—or help connect multiple channels when that makes sense for your goals.',
    },
    {
        question: 'How do you measure whether the work is successful?',
        answer: 'We agree on what matters to your business first, then use relevant, transparent reporting to understand progress and decide what to improve next.',
    },
    {
        question: 'What if we already have an in-house marketing team?',
        answer: 'We can work alongside your team, adding specialist support, fresh perspective, or extra capacity where it’s most useful. We’ll shape the collaboration around how you already work.',
    },
    {
        question: 'How do we get started?',
        answer: 'Start with a conversation about your business and what you want to achieve. We’ll learn about your needs and outline a sensible next step—no pressure or assumptions.',
    },
];

function FaqItem({ index, question, answer, isOpen }) {
    return (
        <AccordionItem
            value={`item-${index}`}
            className='border-b border-stone-200 transition-colors dark:border-white/10'
        >
            <AccordionTrigger className='group flex w-full items-center justify-between gap-4 py-5 text-left hover:no-underline [&>svg]:hidden :data-[slot=accordion-trigger-icon]]:hidden'>
                <div className='flex items-baseline gap-4 sm:gap-6'>
                    <span className='text-xs font-bold tracking-wider text-lime-700 dark:text-[#c7f36b]'>
                        {String(index + 1).padStart(2, '0')}
                    </span>

                    <span
                        className={`text-base font-bold leading-snug tracking-tight transition-colors sm:text-lg ${
                            isOpen
                                ? 'text-lime-700 dark:text-[#c7f36b]'
                                : 'text-stone-900 group-hover:text-lime-700 dark:text-stone-100 dark:group-hover:text-[#c7f36b]'
                        }`}
                    >
                        {question}
                    </span>
                </div>

                <span
                    aria-hidden='true'
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
                        isOpen
                            ? 'border-lime-600 bg-[#c7f36b] text-[#17231f]'
                            : 'border-stone-200 bg-stone-100 text-stone-700 group-hover:border-lime-600/50 group-hover:bg-lime-50 group-hover:text-lime-800 dark:border-white/15 dark:bg-[#202e27] dark:text-stone-200 dark:group-hover:border-[#c7f36b]/50 dark:group-hover:text-[#c7f36b]'
                    }`}
                >
                    {isOpen ? (
                        <Minus className='h-4 w-4' />
                    ) : (
                        <Plus className='h-4 w-4' />
                    )}
                </span>
            </AccordionTrigger>

            <AccordionContent className='pb-6 pt-1 pl-8 pr-4 sm:pl-12 sm:pr-12'>
                <p className='m-0 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300'>
                    {answer}
                </p>
            </AccordionContent>
        </AccordionItem>
    );
}

export default function Faq() {
    const [openItems, setOpenItems] = useState(['item-0']);

    return (
        <section
            id='faq'
            aria-labelledby='faq-title'
            className='bg-white px-6 py-20 text-stone-900 dark:bg-[#17231f] dark:text-white lg:px-24 lg:py-28'
        >
            <div className='mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16'>
                {/* Left: Intro */}
                <div className='lg:sticky lg:top-28 lg:col-span-5'>
                    <Eyebrow>Good questions</Eyebrow>

                    <h2
                        id='faq-title'
                        className='mt-4 mb-4 text-4xl font-bold leading-none tracking-tight text-stone-900 sm:text-5xl dark:text-white'
                    >
                        A few things you might be{' '}
                        <span className='text-lime-700 dark:text-[#c7f36b]'>
                            wondering.
                        </span>
                    </h2>

                    <p className='m-0 max-w-md text-base leading-relaxed text-stone-600 dark:text-stone-300'>
                        Every business is different. Here are a few helpful
                        starting points—we’re happy to talk through the details
                        with you.
                    </p>

                    <a
                        href='mailto:hello@brightside.digital'
                        className='group mt-8 inline-flex flex-col gap-1 text-xs font-medium text-stone-500 no-underline dark:text-stone-400'
                    >
                        <span>Have another question?</span>
                        <span className='inline-flex items-center gap-1.5 text-sm font-bold text-stone-900 transition-colors group-hover:text-lime-700 dark:text-white dark:group-hover:text-[#c7f36b]'>
                            <span>Talk to our team</span>
                            <span
                                aria-hidden='true'
                                className='text-lime-700 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#c7f36b]'
                            >
                                ↗
                            </span>
                        </span>
                    </a>
                </div>

                {/* Right: Accordion list */}
                <div className='lg:col-span-7'>
                    <Accordion
                        type='multiple'
                        value={openItems}
                        onValueChange={setOpenItems}
                        className='border-t border-stone-200 dark:border-white/10'
                    >
                        {faqs.map((faq, i) => (
                            <FaqItem
                                key={faq.question}
                                index={i}
                                isOpen={openItems.includes(`item-${i}`)}
                                {...faq}
                            />
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
