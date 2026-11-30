import Eyebrow from '@/components/components/Eyebrow';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
    function handleGoBack() {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = '#home';
        }
    }

    return (
        <main className='relative flex min-h-[calc(100vh-88px)] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_80%_25%,rgb(91_140_32/22%),transparent_36%),#17231f] px-6 py-24 text-white lg:px-24'>
            <div className='mx-auto w-full max-w-287.5'>
                <div className='max-w-2xl'>
                    <Eyebrow>Page not found</Eyebrow>

                    <p className='mt-4 mb-2 text-7xl font-extrabold tracking-tight text-[#c7f36b] sm:text-8xl'>
                        404
                    </p>

                    <h1 className='m-0 text-[clamp(2.6rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.06em] text-[#f1f5ee]'>
                        Looks like this page{' '}
                        <span className='text-[#c7f36b]'>took a detour.</span>
                    </h1>

                    <p className='mt-5 mb-10 max-w-lg text-base leading-relaxed text-[#aeb9b1] sm:text-lg'>
                        The link you followed may be broken, or the page may
                        have moved. Head back home or return to the page you
                        came from.
                    </p>

                    <div className='flex flex-wrap items-center gap-4'>
                        <Button
                            asChild
                            className='h-14 rounded-full bg-[#c7f36b] px-8 text-base font-bold text-[#17231f] shadow-[0_10px_24px_rgb(199_243_107/18%)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#b6e651]'
                        >
                            <a href='#home'>
                                <Home className='mr-2.5 size-5' />
                                Back to home
                            </a>
                        </Button>

                        <Button
                            type='button'
                            onClick={handleGoBack}
                            variant='outline'
                            className='h-14 rounded-full border-white/20 bg-white/5 px-8 text-base font-semibold text-[#dce8d9] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#c7f36b] hover:bg-[#c7f36b]/10 hover:text-[#c7f36b]'
                        >
                            <ArrowLeft className='mr-2.5 size-5' />
                            Previous page
                        </Button>
                    </div>
                </div>
            </div>
        </main>
    );
}
