const Section = ({ styles = '', title, description, children }) => (
    <section className={`${styles} min-w-0 overflow-hidden`}>
        <header className='flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.07] px-4 py-3 sm:px-5'>
            <div className='flex min-w-0 items-start gap-3'>
                <div className='min-w-0'>
                    <h2 className='text-[13px] font-semibold text-zinc-100'>
                        {title}
                    </h2>
                    {description && (
                        <p className='mt-1 max-w-2xl text-[11px] leading-relaxed text-zinc-500'>
                            {description}
                        </p>
                    )}
                </div>
            </div>
        </header>
        <div className='space-y-4 p-4 sm:p-5'>{children}</div>
    </section>
)
export default Section
