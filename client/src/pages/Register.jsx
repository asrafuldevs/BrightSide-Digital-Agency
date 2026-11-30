import Eyebrow from '@/components/components/Eyebrow';
import RegisterForm from '@/components/components/auth/RegisterForm';
import { useState } from 'react';

export default function Register() {
    const [registeredUser, setRegisteredUser] = useState(null);

    function handleRegister(data) {
        setRegisteredUser(data);
    }

    return (
        <main className='relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_80%_20%,rgb(91_140_32/22%),transparent_38%),#17231f] px-6 py-16 text-white lg:px-24'>
            <div className='mx-auto grid w-full max-w-287.5 grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16'>
                {/* Left: Brand Intro */}
                <div className='max-w-xl'>
                    {/* <a
                        href='#home'
                        aria-label='Brightside Digital home'
                        className='mb-8 inline-flex items-center gap-2.5 text-xl font-bold tracking-[-0.06em] text-[#f1f5ee] no-underline'
                    >
                        <span
                            aria-hidden='true'
                            className='grid size-8 place-items-center rounded-xl bg-[#c7f36b] text-base font-extrabold text-[#17231f]'
                        >
                            B
                        </span>
                        <span>
                            brightside<span className='text-[#6a9c24]'>.</span>
                        </span>
                    </a> */}

                    <Eyebrow>Get started</Eyebrow>

                    <h1 className='mt-4 mb-4 text-[clamp(2.4rem,4.5vw,4rem)] font-bold leading-[1.02] tracking-[-0.06em] text-[#f1f5ee]'>
                        Build your next move{' '}
                        <span className='text-[#c7f36b]'>with us.</span>
                    </h1>

                    <p className='m-0 max-w-md text-sm leading-relaxed text-[#aeb9b1] sm:text-base'>
                        Create your account to launch campaigns, monitor growth,
                        and collaborate with your team in one place.
                    </p>

                    {registeredUser && (
                        <div className='mt-6 max-w-md rounded-2xl border border-[#c7f36b]/35 bg-[#c7f36b]/10 px-4 py-3 text-xs font-medium text-[#dce8d9]'>
                            Account ready for{' '}
                            <strong className='text-[#c7f36b]'>
                                {registeredUser.name}
                            </strong>{' '}
                            ({registeredUser.email})
                        </div>
                    )}
                </div>

                {/* Right: Register Card Form */}
                <div className='flex justify-center lg:justify-end'>
                    <RegisterForm onRegister={handleRegister} />
                </div>
            </div>
        </main>
    );
}
