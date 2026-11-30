import Eyebrow from '@/components/components/Eyebrow';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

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

function FaqItem({ index, question, answer }) {
    return (
        <AccordionItem
            value={`item-${index}`}
            className='border-b border-[#e6ebe2] dark:border-[#344337]'
        >
            <AccordionTrigger className='group grid min-h-20.5 w-full grid-cols-[2.5rem_minmax(0,1fr)_2rem] items-center gap-[0.6rem] px-1 py-4 text-left hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#6a9c24] :data-[slot=accordion-trigger-icon]]:hidden max-[700px]:min-h-19 max-[700px]:grid-cols-[2rem_minmax(0,1fr)_2rem] max-[700px]:gap-[0.4rem]'>
                <span className='text-[0.66rem] font-bold tracking-[0.06em] text-[#91a085]'>
                    {String(index + 1).padStart(2, '0')}
                </span>

                <span className='text-[clamp(0.9rem,1.5vw,1.05rem)] font-bold leading-[1.45] tracking-tight text-[#26352b] transition-colors duration-180 group-hover:text-[#5b8c20] group-data-open:text-[#c7f36b] dark:text-[#e6ede5] dark:group-hover:text-[#c7f36b]'>
                    {question}
                </span>

                <span
                    aria-hidden='true'
                    className='relative block size-7.5 justify-self-end rounded-full bg-[#f0f5e9] transition-[background-color,transform] duration-180 group-data-open:rotate-45 group-data-open:bg-[#c7f36b] dark:bg-[#29382c] dark:group-data-open:bg-[#c7f36b]'
                >
                    <span className='absolute left-1/2 top-1/2 h-[1.5px] w-2.75 -translate-x-1/2 -translate-y-1/2 bg-[#527b2b] group-data-open:bg-[#17231f] dark:bg-[#c7f36b] dark:group-data-open:bg-[#17231f]' />
                    <span className='absolute left-1/2 top-1/2 h-[1.5px] w-2.75 -translate-x-1/2 -translate-y-1/2 rotate-90 bg-[#527b2b] transition-transform duration-180 group-data-open:rotate-0 group-data-open:bg-[#17231f] dark:bg-[#c7f36b] dark:group-data-open:bg-[#17231f]' />
                </span>
            </AccordionTrigger>

            <AccordionContent>
                <p className='m-0 pb-[1.35rem] pl-[3.1rem] pr-10 text-[0.88rem] leading-[1.7] text-[#78827b] dark:text-[#aebbb0] max-[700px]:pl-[2.4rem] max-[700px]:pr-0'>
                    {answer}
                </p>
            </AccordionContent>
        </AccordionItem>
    );
}

export default function Faq() {
    return (
        <section
            id='faq'
            aria-labelledby='faq-title'
            className='bg-white px-[clamp(1.25rem,9vw,9rem)] py-[clamp(4.5rem,9vw,8rem)] dark:bg-[#151e18] max-[700px]:px-5 max-[700px]:py-18'
        >
            <div className='mx-auto grid max-w-287.5 grid-cols-[minmax(260px,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(2.5rem,8vw,8rem)] max-[700px]:grid-cols-1 max-[700px]:gap-10'>
                {/* Intro (sticky on desktop) */}
                <div className='sticky top-30 max-[700px]:static'>
                    <Eyebrow>Good questions</Eyebrow>

                    <h2
                        id='faq-title'
                        className='my-4 text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold leading-[0.99] tracking-[-0.075em] text-[#17231f] dark:text-[#edf2eb] max-[700px]:max-w-125 max-[700px]:text-[clamp(2.5rem,11vw,3.5rem)]'
                    >
                        A few things you might be{' '}
                        <span className='text-[#6a9c24]'>wondering.</span>
                    </h2>

                    <p className='m-0 max-w-90 text-[0.95rem] leading-[1.7] text-[#78827b] dark:text-[#aebbb0]'>
                        Every business is different. Here are a few helpful
                        starting points—we’re happy to talk through the details
                        with you.
                    </p>

                    <a
                        href='mailto:hello@brightside.digital'
                        className='group mt-8 grid gap-[0.4rem] text-[0.75rem] text-[#89938b] no-underline max-[700px]:mt-5'
                    >
                        Have another question?
                        <strong className='inline-flex items-center gap-2 text-[0.85rem] font-bold text-[#36502b] dark:text-[#dce8d9]'>
                            Talk to our team
                            <span
                                aria-hidden='true'
                                className='text-[#6a9c24] transition-transform duration-180 group-hover:-translate-y-0.5 group-hover:translate-x-0.75'
                            >
                                ↗
                            </span>
                        </strong>
                    </a>
                </div>

                {/* Accordion list */}
                <Accordion
                    type='multiple'
                    className='border-t border-[#e6ebe2] dark:border-[#344337]'
                >
                    {faqs.map((faq, i) => (
                        <FaqItem key={faq.question} index={i} {...faq} />
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
