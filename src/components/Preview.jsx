import React from 'react'

const checker = {
    backgroundColor: '#0b0e13',
    backgroundImage:
        'linear-gradient(45deg,#171c24 25%,transparent 25%,transparent 75%,#171c24 75%),linear-gradient(45deg,#171c24 25%,transparent 25%,transparent 75%,#171c24 75%)',
    backgroundSize: '16px 16px',
    backgroundPosition: '0 0, 8px 8px',
}

const Preview = ({ src, label, meta }) => {
    const [dims, setDims] = React.useState(null)
    return (
        <figure className='min-w-0 overflow-hidden border border-white/[0.09] bg-[#0b0e13]'>
            <a
                href={src}
                target='_blank'
                rel='noreferrer'
                title='Open full size image'
                className='block'
                style={checker}
            >
                <img
                    src={src}
                    alt={label}
                    onLoad={(e) =>
                        setDims({
                            w: e.currentTarget.naturalWidth,
                            h: e.currentTarget.naturalHeight,
                        })
                    }
                    className='max-h-72 min-h-32 w-full object-contain'
                />
            </a>
            <figcaption className='flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] px-3 py-2'>
                <span className='text-[11px] font-medium text-zinc-300'>
                    {label}
                </span>
                <span className='font-mono text-[10px] text-zinc-600'>
                    {[dims && `${dims.w} × ${dims.h} px`, meta]
                        .filter(Boolean)
                        .join(' / ')}
                </span>
            </figcaption>
        </figure>
    )
}
export default Preview
