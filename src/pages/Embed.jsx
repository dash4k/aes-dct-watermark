import React from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import watermark from '../utils/watermark.js'
import aes256gcm from '../utils/seal.js'
import useInput from '../hooks/useInput.js'
import useObjectUrl from '../hooks/useObjectUrl.js'
import useTimed from '../hooks/useTimed.js'
import FilePicker from '../components/FilePicker.jsx'
import Preview from '../components/Preview.jsx'
import Section from '../components/Section.jsx'
import PasswordField from '../components/PasswordField.jsx'
import Icon from '../components/Icon.jsx'
import { ui } from '../utils/utils.js'

const { embed } = watermark()
const { seal } = aes256gcm()

const Embed = () => {
    const { password, onPasswordChange, setHandoffBlob } = useOutletContext()
    const [message, onMessageChange] = useInput('')
    const [sourceFile, setSourceFile] = React.useState(null)
    const [outputBlob, setOutputBlob] = React.useState(null)
    const [busy, timed] = useTimed()
    const sourceUrl = useObjectUrl(sourceFile)
    const outputUrl = useObjectUrl(outputBlob)

    const handleEmbed = (e) => {
        e?.preventDefault()
        timed('Embedding', async () => {
            if (!sourceFile) throw new Error('Pick an image first')
            if (!password) throw new Error('Password is empty')
            const sealed = await seal(password, message)
            const blob = await embed(sourceFile, sealed)
            setOutputBlob(blob)
            setHandoffBlob(
                new File([blob], 'watermarked.png', { type: blob.type }),
            )
        })
    }
    const download = () => {
        const a = document.createElement('a')
        a.href = outputUrl
        a.download = 'watermarked.png'
        a.click()
    }

    return (
        <div className='space-y-5'>
            <div className='flex flex-wrap items-end justify-between gap-3 border-b border-white/8 pb-4'>
                <div>
                    <div className='mb-1 font-mono text-[10px] uppercase tracking-[.15em] text-sky-400'>
                        Workspace / Encode
                    </div>
                    <h1 className='text-xl font-semibold tracking-tight text-zinc-100'>
                        Embed message
                    </h1>
                    <p className='mt-1 text-[12px] text-zinc-500'>
                        Encrypt a text payload and hide it inside an image.
                    </p>
                </div>
            </div>
            <PasswordField value={password} onChange={onPasswordChange} />
            <Section
                styles={ui.card}
                title='Payload configuration'
                description='Select the carrier image and provide the plaintext message.'
            >
                <div className='grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]'>
                    <div className='space-y-2'>
                        <label className={`${ui.label} mb-3.5`}>
                            Carrier image
                        </label>
                        <FilePicker
                            file={sourceFile}
                            onFile={(f) => {
                                setSourceFile(f)
                                setOutputBlob(null)
                            }}
                            onClear={() => {
                                setSourceFile(null)
                                setOutputBlob(null)
                            }}
                            hint='PNG, JPEG, WebP'
                        />
                    </div>
                    <div className='space-y-2'>
                        <div className='flex items-center justify-between'>
                            <label htmlFor='message' className={ui.label}>
                                Plaintext message
                            </label>
                            <span className='font-mono text-[10px] tabular-nums text-zinc-600'>
                                {message.length} chars
                            </span>
                        </div>
                        <textarea
                            id='message'
                            rows={4}
                            className={`${ui.input} min-h-20 resize-y`}
                            value={message}
                            onChange={onMessageChange}
                            placeholder='Enter the message to conceal...'
                        />
                    </div>
                </div>
                <div className='flex flex-wrap items-center justify-between gap-3 border-t border-white/6 pt-3'>
                    <span className='inline-flex items-center gap-2 text-[10px] text-zinc-600'>
                        <Icon name='info' className='h-3.5 w-3.5' /> Image
                        capacity depends on carrier dimensions.
                    </span>
                    <button
                        type='button'
                        onClick={handleEmbed}
                        className={`${ui.primary} cursor-pointer`}
                        disabled={busy}
                    >
                        <Icon name='lock' />
                        {busy ? 'Embedding…' : 'Encrypt & embed'}
                        <Icon name='arrow' className='h-3.5 w-3.5' />
                    </button>
                </div>
            </Section>
            {outputUrl && (
                <Section
                    styles={ui.card}
                    title='Generated carrier'
                    description='The encrypted payload has been embedded into the output image.'
                >
                    <div className='grid gap-3 sm:grid-cols-2'>
                        {sourceUrl && (
                            <Preview src={sourceUrl} label='Original carrier' />
                        )}
                        <Preview
                            src={outputUrl}
                            label='Watermarked image'
                            meta='PNG output'
                        />
                    </div>
                    <div className='flex flex-wrap items-center justify-between gap-3 border-t border-white/6 pt-3'>
                        <span className='inline-flex items-center gap-2 text-[10px] text-emerald-400'>
                            <Icon name='check' className='h-3.5 w-3.5' />{' '}
                            Payload embedded successfully
                        </span>
                        <div className='flex flex-wrap gap-2'>
                            <Link to='/extract' className={ui.secondary}>
                                Verify in Extract{' '}
                                <Icon name='arrow' className='h-3.5 w-3.5' />
                            </Link>
                            <button className={ui.primary} onClick={download}>
                                <Icon name='download' /> Download PNG
                            </button>
                        </div>
                    </div>
                </Section>
            )}
        </div>
    )
}
export default Embed
