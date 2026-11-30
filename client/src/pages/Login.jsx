import Eyebrow from '@/components/components/Eyebrow';
import LoginForm from '@/components/components/auth/LoginForm';
import { useState } from 'react';

export default function Login() {
    const [signedInUser, setSignedInUser] = useState('');

    function handleLogin(data) {
        setSignedInUser(data.email);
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

                    <Eyebrow>Member portal</Eyebrow>

                    <h1 className='mt-4 mb-4 text-[clamp(2.4rem,4.5vw,4rem)] font-bold leading-[1.02] tracking-[-0.06em] text-[#f1f5ee]'>
                        Sign in to track{' '}
                        <span className='text-[#c7f36b]'>your growth.</span>
                    </h1>

                    <p className='m-0 max-w-md text-sm leading-relaxed text-[#aeb9b1] sm:text-base'>
                        Access your campaigns, performance reports, and team
                        updates in one focused workspace.
                    </p>

                    {signedInUser && (
                        <div className='mt-6 max-w-md rounded-2xl border border-[#c7f36b]/35 bg-[#c7f36b]/10 px-4 py-3 text-xs font-medium text-[#dce8d9]'>
                            Signed in as{' '}
                            <strong className='text-[#c7f36b]'>
                                {signedInUser}
                            </strong>
                            .
                        </div>
                    )}
                </div>

                {/* Right: Login Card Form */}
                <div className='flex justify-center lg:justify-end'>
                    <LoginForm onLogin={handleLogin} />
                </div>
            </div>
        </main>
    );
}
