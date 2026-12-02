import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    CheckCircle2,
    Mail,
    MessageSquare,
    Phone,
    Send,
    User,
} from 'lucide-react';
import { useState } from 'react';

const initialFormState = {
    name: '',
    email: '',
    phone: '',
    message: '',
};

export default function ContactForm({ onSubmitForm }) {
    const [formData, setFormData] = useState(initialFormState);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Update individual input field values cleanly
    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (errorMessage) {
            setErrorMessage('');
        }
    }

    // Validate fields and send payload to backend handler
    async function handleSubmit(e) {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        const cleanName = formData.name.trim();
        const cleanEmail = formData.email.trim();
        const cleanPhone = formData.phone.trim();
        const cleanMessage = formData.message.trim();

        if (!cleanName || !cleanEmail || !cleanPhone || !cleanMessage) {
            setErrorMessage('Please fill out name, email, phone, and message.');
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(cleanEmail)) {
            setErrorMessage('Please enter a valid email address.');
            return;
        }

        const payload = {
            name: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
            message: cleanMessage,
        };

        setIsSubmitting(true);

        try {
            // If parent passes a custom handler, use it; otherwise send directly to backend API
            if (onSubmitForm) {
                await onSubmitForm(payload);
            } else {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(
                        errorData.message || 'Failed to send your message.'
                    );
                }
            }

            setFormData(initialFormState);
            setSuccessMessage(
                'Thanks for reaching out. Your message has been sent.'
            );
        } catch (err) {
            setErrorMessage(
                err.message || 'Something went wrong. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Card className='w-full rounded-3xl border border-stone-200 bg-white p-6 text-stone-900 shadow-lg sm:p-8 dark:border-white/12 dark:bg-[#202f29]/95 dark:text-stone-50 dark:shadow-2xl'>
            <CardHeader className='space-y-2 p-0'>
                <CardTitle className='text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-white'>
                    Send us a message
                </CardTitle>
                <CardDescription className='text-sm text-stone-600 dark:text-[#aeb9b1]'>
                    Share a few details about your goals and we’ll get back to
                    you shortly.
                </CardDescription>
            </CardHeader>

            <CardContent className='mt-6 p-0'>
                <form onSubmit={handleSubmit} className='space-y-5' noValidate>
                    {errorMessage && (
                        <div
                            role='alert'
                            className='rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-200'
                        >
                            {errorMessage}
                        </div>
                    )}

                    {successMessage && (
                        <div
                            role='status'
                            className='flex items-center gap-2.5 rounded-2xl border border-lime-600/30 bg-lime-50 px-4 py-3 text-xs font-semibold text-lime-900 dark:border-[#c7f36b]/35 dark:bg-[#c7f36b]/10 dark:text-[#c7f36b]'
                        >
                            <CheckCircle2 className='h-4 w-4 shrink-0' />
                            <span>{successMessage}</span>
                        </div>
                    )}

                    {/* Name Input */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='contact-name'
                            className='text-xs font-bold tracking-wider text-stone-700 uppercase dark:text-[#dce8d9]'
                        >
                            Name
                        </Label>
                        <div className='relative'>
                            <User
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-[#8fa095]'
                            />
                            <Input
                                id='contact-name'
                                name='name'
                                type='text'
                                autoComplete='name'
                                placeholder='Your full name'
                                value={formData.name}
                                onChange={handleChange}
                                className='h-12 rounded-2xl border-stone-300 bg-stone-50 pr-4 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:border-lime-700 focus-visible:ring-0 dark:border-white/12 dark:bg-[#17231f]/80 dark:text-[#f1f5ee] dark:placeholder:text-[#7c8c82] dark:focus-visible:border-[#c7f36b]'
                            />
                        </div>
                    </div>

                    {/* Email Input */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='contact-email'
                            className='text-xs font-bold tracking-wider text-stone-700 uppercase dark:text-[#dce8d9]'
                        >
                            Email
                        </Label>
                        <div className='relative'>
                            <Mail
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-[#8fa095]'
                            />
                            <Input
                                id='contact-email'
                                name='email'
                                type='email'
                                autoComplete='email'
                                placeholder='you@company.com'
                                value={formData.email}
                                onChange={handleChange}
                                className='h-12 rounded-2xl border-stone-300 bg-stone-50 pr-4 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:border-lime-700 focus-visible:ring-0 dark:border-white/12 dark:bg-[#17231f]/80 dark:text-[#f1f5ee] dark:placeholder:text-[#7c8c82] dark:focus-visible:border-[#c7f36b]'
                            />
                        </div>
                    </div>

                    {/* Phone Input */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='contact-phone'
                            className='text-xs font-bold tracking-wider text-stone-700 uppercase dark:text-[#dce8d9]'
                        >
                            Phone
                        </Label>
                        <div className='relative'>
                            <Phone
                                aria-hidden='true'
                                className='pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-[#8fa095]'
                            />
                            <Input
                                id='contact-phone'
                                name='phone'
                                type='tel'
                                autoComplete='tel'
                                placeholder='+880 1XXX-XXXXXX'
                                value={formData.phone}
                                onChange={handleChange}
                                className='h-12 rounded-2xl border-stone-300 bg-stone-50 pr-4 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:border-lime-700 focus-visible:ring-0 dark:border-white/12 dark:bg-[#17231f]/80 dark:text-[#f1f5ee] dark:placeholder:text-[#7c8c82] dark:focus-visible:border-[#c7f36b]'
                            />
                        </div>
                    </div>

                    {/* Message Textarea */}
                    <div className='space-y-1.5'>
                        <Label
                            htmlFor='contact-message'
                            className='text-xs font-bold tracking-wider text-stone-700 uppercase dark:text-[#dce8d9]'
                        >
                            Message
                        </Label>
                        <div className='relative'>
                            <MessageSquare
                                aria-hidden='true'
                                className='pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-stone-400 dark:text-[#8fa095]'
                            />
                            <textarea
                                id='contact-message'
                                name='message'
                                rows={4}
                                placeholder='Tell us about your project, timeline, or questions...'
                                value={formData.message}
                                onChange={handleChange}
                                className='w-full rounded-2xl resize-none border border-stone-300 bg-stone-50 py-3 pr-4 pl-10 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-lime-700 focus:outline-none dark:border-white/12 dark:bg-[#17231f]/80 dark:text-[#f1f5ee] dark:placeholder:text-[#7c8c82] dark:focus:border-[#c7f36b]'
                            />
                        </div>
                    </div>

                    <Button
                        type='submit'
                        disabled={isSubmitting}
                        className='h-12 w-full rounded-full bg-[#c7f36b] px-6 text-sm font-bold text-[#17231f] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#b6e651] disabled:opacity-60'
                    >
                        <span className='inline-flex items-center justify-center gap-2'>
                            <Send className='h-4 w-4' />
                            <span>
                                {isSubmitting ? 'Sending...' : 'Send message'}
                            </span>
                        </span>
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
