import React from 'react'
import toast from 'react-hot-toast'
import { useOutletContext } from 'react-router-dom'
import watermark from '../utils/watermark.js'
import aes256gcm from '../utils/seal.js'
import useObjectUrl from '../hooks/useObjectUrl.js'
import useTimed from '../hooks/useTimed.js'
import FilePicker from '../components/FilePicker.jsx'
import Preview from '../components/Preview.jsx'
import Section from '../components/Section.jsx'
import PasswordField from '../components/PasswordField.jsx'
import Icon from '../components/Icon.jsx'
import { ui } from '../utils/utils.js'

const { extract } = watermark()
const { open } = aes256gcm()

const Extract = () => {
    const { password, onPasswordChange, handoffBlob } = useOutletContext()
    const [extractBlob, setExtractBlob] = React.useState(handoffBlob)
    const [result, setResult] = React.useState(null)
    const [prevHandoff, setPrevHandoff] = React.useState(handoffBlob)
    const [busy, timed] = useTimed()
    const extractUrl = useObjectUrl(extractBlob)

    if (handoffBlob !== prevHandoff) {
        setPrevHandoff(handoffBlob)
        if (handoffBlob) {
            setExtractBlob(handoffBlob)
            setResult(null)
        }
    }

    const handleExtract = () => {
        setResult(null)
        timed('Extracting', async () => {
            if (!extractBlob) throw new Error('Nothing to extract from')
            if (!password) throw new Error('Password is empty')
            const bytes = await extract(extractBlob)
            const text = bytes ? await open(password, bytes) : null
            setResult(text || false)
        })
    }
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(result)
            toast.success('Copied to clipboard')
        } catch {
            toast.error('Could not copy')
        }
    }

    return (
        <div className='space-y-5'>
            <div className='flex flex-wrap items-end justify-between gap-3 border-b border-white/8 pb-4'>
                <div>
                    <div className='mb-1 font-mono text-[10px] uppercase tracking-[.15em] text-sky-400'>
                        Workspace / Decode
                    </div>
                    <h1 className='text-xl font-semibold tracking-tight text-zinc-100'>
                        Extract message
                    </h1>
                    <p className='mt-1 text-[12px] text-zinc-500'>
                        Locate an embedded payload and decrypt its contents.
                    </p>
                </div>
            </div>
            <PasswordField value={password} onChange={onPasswordChange} />
            <Section
                styles={ui.card}
                title='Source image'
                description={
                    handoffBlob
                        ? 'A carrier from the Embed workflow is ready. You can also select another image.'
                        : 'Choose an image that contains a PixelSeal payload.'
                }
            >
                <FilePicker
                    file={extractBlob instanceof File ? extractBlob : null}
                    onFile={(f) => {
                        setResult(null)
                        setExtractBlob(f)
                    }}
                    onClear={() => {
                        setResult(null)
                        setExtractBlob(null)
                    }}
                    hint='PNG, JPEG, WebP'
                />
                {extractUrl && (
                    <div className='max-w-full flex items-center justify-center'>
                        <Preview
                            src={extractUrl}
                            label='Selected carrier'
                            meta={`${(extractBlob.size / 1024).toFixed(1)} KB`}
                        />
                    </div>
                )}
                <div className='flex flex-wrap items-center justify-between gap-3 border-t border-white/6 pt-3'>
                    <span className='text-[10px] text-zinc-600'>
                        Requires the passphrase used during embedding.
                    </span>
                    <button
                        className={`${ui.primary} cursor-pointer`}
                        onClick={handleExtract}
                        disabled={busy || !extractBlob}
                    >
                        <Icon name='search' />
                        {busy ? 'Extracting…' : 'Extract & decrypt'}
                        <Icon name='arrow' className='h-3.5 w-3.5' />
                    </button>
                </div>
            </Section>
            {result !== null && (
                <section
                    role='status'
                    className='overflow-hidden border border-white/9 bg-[#11151b]'
                >
                    {result === false ? (
                        <div className='flex items-start gap-3 p-4'>
                            <Icon
                                name='info'
                                className='mt-0.5 h-4 w-4 shrink-0 text-amber-400'
                            />
                            <div>
                                <p className='text-[12px] font-semibold text-amber-300'>
                                    No readable payload found
                                </p>
                                <p className='mt-1 text-[11px] leading-5 text-zinc-500'>
                                    No watermark was detected, the passphrase
                                    may be incorrect, or the image may be
                                    corrupted.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className='flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-4 py-3'>
                                <div className='inline-flex items-center gap-2 text-[12px] font-semibold text-emerald-400'>
                                    <Icon name='shield' className='h-4 w-4' />{' '}
                                    Message decrypted
                                </div>
                                <button onClick={copy} className={ui.subtle}>
                                    <Icon name='copy' className='h-3.5 w-3.5' />{' '}
                                    Copy text
                                </button>
                            </div>
                            <div className='p-4'>
                                <p className='mb-2 font-mono text-[10px] uppercase tracking-[.12em] text-zinc-600'>
                                    Recovered plaintext
                                </p>
                                <p className='whitespace-pre-wrap wrap-break-words font-mono text-[12px] leading-6 text-zinc-200'>
                                    {result}
                                </p>
                            </div>
                        </>
                    )}
                </section>
            )}
        </div>
    )
}
export default Extract
