export default function Eyebrow({ children }) {
    return (
        <p className='m-0 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-lime-700 dark:text-[#c7f36b]'>
            <span
                aria-hidden='true'
                className='h-2 w-2 rounded-full bg-lime-600 shadow-[0_0_0_4px_rgb(131_182_59/16%)] animate-[brightside-pulse_2.4s_ease-in-out_infinite] dark:bg-[#83b63b]'
            />
            {children}
        </p>
    );
}
