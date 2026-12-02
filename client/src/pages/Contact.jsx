import ContactForm from '@/components/components/ContactForm';
import Eyebrow from '@/components/components/Eyebrow';
import { Card } from '@/components/ui/card';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

const contactDetails = [
    {
        label: 'Email us',
        value: 'hello@brightside.digital',
        href: 'mailto:hello@brightside.digital',
        icon: Mail,
    },
    {
        label: 'Call or WhatsApp',
        value: '+880 1700-000000',
        href: 'tel:+8801700000000',
        icon: Phone,
    },
    {
        label: 'Working style',
        value: 'Remote-first worldwide',
        href: null,
        icon: MapPin,
    },
    {
        label: 'Response time',
        value: 'Within 1 business day',
        href: null,
        icon: Clock,
    },
];

export default function Contact() {
    // Send contact form data to your backend endpoint
    async function handleContactSubmit(payload) {
        const apiUrl = import.meta.env.VITE_API_URL || '';
        const response = await fetch(`${apiUrl}/api/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                data.message || 'Unable to submit your message right now.'
            );
        }

        return data;
    }

    return (
        <main className='min-h-screen bg-stone-50 px-6 py-20 text-stone-900 dark:bg-[#17231f] dark:text-stone-50 lg:px-24 lg:py-28'>
            <div className='mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16'>
                {/* Left Column: Intro & Quick Contact Info */}
                <div className='lg:col-span-6'>
                    <Eyebrow>Get in touch</Eyebrow>

                    <h1 className='mt-4 mb-4 text-4xl font-bold leading-none tracking-tight text-stone-900 sm:text-5xl lg:text-6xl dark:text-white'>
                        Let’s build something{' '}
                        <span className='text-lime-700 dark:text-[#c7f36b]'>
                            worth sharing.
                        </span>
                    </h1>

                    <p className='max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300'>
                        Whether you need a sharper strategy, a new campaign, or
                        ongoing support, send over a note and we’ll point you in
                        the right direction.
                    </p>

                    <div className='mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2'>
                        {contactDetails.map((item) => {
                            const IconComponent = item.icon;

                            return (
                                <Card
                                    key={item.label}
                                    className='rounded-2xl border border-stone-200 bg-white p-4 text-stone-900 shadow-xs dark:border-white/10 dark:bg-[#202e27] dark:text-white dark:shadow-none'
                                >
                                    <div className='flex items-center gap-2 text-xs font-bold tracking-wider text-lime-700 uppercase dark:text-[#c7f36b]'>
                                        <IconComponent className='h-4 w-4' />
                                        <span>{item.label}</span>
                                    </div>

                                    {item.href ? (
                                        <a
                                            href={item.href}
                                            className='mt-2 block text-sm font-semibold text-stone-900 no-underline transition-colors hover:text-lime-700 dark:text-stone-100 dark:hover:text-[#c7f36b]'
                                        >
                                            {item.value}
                                        </a>
                                    ) : (
                                        <p className='mt-2 mb-0 text-sm font-semibold text-stone-800 dark:text-stone-200'>
                                            {item.value}
                                        </p>
                                    )}
                                </Card>
                            );
                        })}
                    </div>
                </div>

                {/* Right Column: Contact Form */}
                <div className='lg:col-span-6'>
                    <ContactForm onSubmitForm={handleContactSubmit} />
                </div>
            </div>
        </main>
    );
}
