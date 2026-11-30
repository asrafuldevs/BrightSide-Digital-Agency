import { ModeToggle } from '@/components/mode-toggle';
import { useEffect, useState } from 'react';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'How we work', href: '#work' },
    { label: 'FAQs', href: '#faq' },
    { label: 'Our impact', href: '#results' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        function handleScroll() {
            setIsScrolled(window.scrollY > 16);
        }

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-40 px-3 transition-all duration-200 sm:px-6 ${
                isScrolled ? 'pt-2' : 'pt-3'
            }`}
        >
            <div
                className={`mx-auto grid w-full max-w-375 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-[clamp(1rem,2vw,2rem)] rounded-[1.25rem] border px-[clamp(1rem,3vw,2.5rem)] backdrop-blur-[22px] backdrop-saturate-165 transition-[background-color,box-shadow,border-color,min-height] duration-180 ease-out max-[900px]:grid-cols-[auto_1fr_auto] ${
                    isScrolled
                        ? 'min-h-16 border-white/90 bg-white/82 shadow-[0_12px_35px_rgb(23_35_31/13%)] dark:border-[#344337] dark:bg-[#151e18]/85 dark:shadow-none'
                        : 'min-h-18 border-white/82 bg-white/68 shadow-[0_10px_35px_rgb(23_35_31/10%)] dark:border-[#344337]/80 dark:bg-[#151e18]/70 dark:shadow-none'
                }`}
            >
                {/* Brand */}
                <a
                    href='#home'
                    aria-label='Brightside Digital home'
                    className='inline-flex items-center gap-[0.65rem] justify-self-start text-[1.25rem] font-bold tracking-[-0.06em] text-[#17231f] no-underline dark:text-[#edf2eb]'
                >
                    <span
                        aria-hidden='true'
                        className='grid size-8 place-items-center rounded-4xl bg-[#c7f36b] text-[1rem] tracking-[-0.04em] text-[#17231f]'
                    >
                        B
                    </span>
                    <span>
                        brightside<span className='text-[#6a9c24]'>.</span>
                    </span>
                </a>

                {/* Navigation Links */}
                <nav
                    aria-label='Main navigation'
                    className='hidden items-center gap-[clamp(1.25rem,3vw,2.5rem)] lg:flex'
                >
                    {navLinks.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className='text-[0.9rem] font-semibold text-[#58635d] no-underline transition-colors duration-160 ease-out hover:text-[#5b8c20] focus-visible:text-[#5b8c20] dark:text-[#aebbb0] dark:hover:text-[#c7f36b] dark:focus-visible:text-[#c7f36b]'
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Actions: Search + ModeToggle */}
                <div className='flex items-center justify-self-end gap-[0.6rem]'>
                    <ModeToggle />
                </div>
            </div>
        </header>
    );
}
