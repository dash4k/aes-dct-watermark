import { Link } from 'react-router-dom'
import { ui } from '../utils/utils.js'
import Icon from '../components/Icon.jsx'

const Landing = () => (
    <div className='space-y-8'>
        <section className='grid gap-8 border-b border-white/8 pb-8 lg:grid-cols-[1fr_300px] lg:items-end'>
            <div>
                <h1 className='max-w-2xl text-3xl font-semibold tracking-[-.04em] text-zinc-100 sm:text-4xl'>
                    Hide data in plain sight
                    <span className='text-sky-400'>.</span>
                </h1>
                <p className='mt-3 max-w-xl text-[13px] leading-6 text-zinc-500'>
                    Encrypt a text payload, embed it into image pixels, and
                    recover it later with the correct passphrase. The entire
                    workflow runs locally in your browser.
                </p>
                <div className='mt-6 flex flex-wrap gap-2'>
                    <Link to='/embed' className={ui.primary}>
                        {' '}
                        <Icon name='embed' /> Start embedding{' '}
                        <Icon name='arrow' className='h-3.5 w-3.5' />
                    </Link>
                    <Link to='/extract' className={ui.secondary}>
                        {' '}
                        <Icon name='search' /> Extract payload
                    </Link>
                </div>
            </div>
            <div className='border border-white/9 bg-[#11151b] p-4'>
                <div className='mb-3 flex items-center justify-between'>
                    <span className='text-[10px] font-semibold uppercase tracking-[.14em] text-zinc-500'>
                        Pipeline overview
                    </span>
                </div>
                {[
                    ['1.', 'Encrypt payload', 'AES-256-GCM'],
                    ['2.', 'Embed in pixels', 'LSB steganography'],
                    ['3.', 'Recover payload', 'Decrypt + verify'],
                ].map(([n, title, meta], i) => (
                    <div
                        key={n}
                        className={`flex gap-3 py-3 ${i ? 'border-t border-white/6' : ''}`}
                    >
                        <span className='font-mono text-[10px] text-sky-400'>
                            {n}
                        </span>
                        <div>
                            <p className='text-[12px] text-zinc-200'>{title}</p>
                            <p className='mt-0.5 font-mono text-[10px] text-zinc-600'>
                                {meta}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        <section className='grid gap-px border border-white/8 bg-white/8 sm:grid-cols-3'>
            {[
                [
                    'shield',
                    'Encrypted payload',
                    'AES-256-GCM protects the message before embedding.',
                ],
                [
                    'image',
                    'Pixel-level hiding',
                    'The payload is stored in image pixel data.',
                ],
                [
                    'lock',
                    'Local processing',
                    'Source images and passphrases stay in this browser.',
                ],
            ].map(([icon, title, text]) => (
                <div key={title} className='bg-[#0e1218] p-4'>
                    <div className='mb-3 text-sky-400'>
                        <Icon name={icon} />
                    </div>
                    <h3 className='text-[12px] font-medium text-zinc-200'>
                        {title}
                    </h3>
                    <p className='mt-1 text-[11px] leading-5 text-zinc-600'>
                        {text}
                    </p>
                </div>
            ))}
        </section>
    </div>
)
export default Landing
