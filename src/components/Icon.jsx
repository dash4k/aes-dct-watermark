const paths = {
    lock: (
        <>
            <rect x='4' y='11' width='16' height='9' rx='1.5' />
            <path d='M8 11V8a4 4 0 0 1 8 0v3' />
        </>
    ),
    shield: (
        <>
            <path d='M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z' />
            <path d='M9 12l2 2 4-4' />
        </>
    ),
    image: (
        <>
            <rect x='3' y='4' width='18' height='16' rx='1.5' />
            <circle cx='9' cy='10' r='1.5' />
            <path d='M21 16l-5-5-9 9' />
        </>
    ),
    key: (
        <>
            <circle cx='8' cy='15' r='4' />
            <path d='M11 12l9-9m-3 3l3 3' />
        </>
    ),
    eye: (
        <>
            <path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' />
            <circle cx='12' cy='12' r='3' />
        </>
    ),
    eyeOff: (
        <>
            <path d='M3 3l18 18' />
            <path d='M10.6 6.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.1 4M6.3 6.3A17 17 0 0 0 2 12s3.5 7 10 7c1.6 0 3-.4 4.3-1' />
            <path d='M9.9 9.9a3 3 0 0 0 4.2 4.2' />
        </>
    ),
    download: (
        <>
            <path d='M12 4v12m0 0l-5-5m5 5l5-5' />
            <path d='M4 20h16' />
        </>
    ),
    copy: (
        <>
            <rect x='9' y='9' width='11' height='11' rx='1.5' />
            <path d='M5 15V6a2 2 0 0 1 2-2h9' />
        </>
    ),
    arrow: <path d='M5 12h14m-6-6l6 6-6 6' />,
    search: (
        <>
            <circle cx='11' cy='11' r='7' />
            <path d='M20 20l-3.5-3.5' />
        </>
    ),
    embed: (
        <>
            <rect x='3' y='4' width='18' height='16' rx='1.5' />
            <path d='M9 12h6m-3-3v6' />
        </>
    ),
    close: <path d='M6 6l12 12M18 6L6 18' />,
    check: <path d='M5 12l4 4L19 6' />,
    info: (
        <>
            <circle cx='12' cy='12' r='9' />
            <path d='M12 11v5m0-8h.01' />
        </>
    ),
    sun: (
        <>
            <circle cx='12' cy='12' r='4' />
            <path d='M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42' />
        </>
    ),
    moon: (
        <path d='M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z' />
    ),
}

const Icon = ({ name, className = 'h-4 w-4' }) => (
    <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.7'
        strokeLinecap='round'
        strokeLinejoin='round'
        className={className}
        aria-hidden='true'
    >
        {paths[name] || paths.info}
    </svg>
)
export default Icon
