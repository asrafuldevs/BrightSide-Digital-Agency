export default function Eyebrow({ children }) {
    return (
        <p className='m-0 flex items-center gap-[0.55rem] text-[0.76rem] font-bold uppercase tracking-[0.12em] text-[#5b8c20]'>
            <span className='size-2 rounded-full bg-[#83b63b] shadow-[0_0_0_4px_rgb(131_182_59/14%)] animate-[brightside-pulse_2.4s_ease-in-out_infinite]' />
            {children}
        </p>
    );
}




