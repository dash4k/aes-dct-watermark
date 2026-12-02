import React from 'react'
import { ui } from '../utils/utils.js'
import Icon from './Icon.jsx'

const PasswordField = ({ value, onChange }) => {
    const [show, setShow] = React.useState(false)
    return (
        <section className='border border-white/9 bg-[#11151b]'>
            <div className='flex flex-wrap items-center justify-between gap-2 border-b border-white/6 px-4 py-2.5'>
                <label
                    htmlFor='password'
                    className='text-[11px] font-semibold uppercase tracking-[.12em] text-zinc-300'
                >
                    Cryptographic key
                </label>
                <span className='inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500'>
                    <Icon name='shield' className='h-3 w-3 text-emerald-400' />{' '}
                    AES-256-GCM
                </span>
            </div>
            <div className='relative p-3'>
                <span className='pointer-events-none absolute inset-y-0 left-6 flex items-center text-zinc-600'>
                    <Icon name='key' className='h-3.5 w-3.5' />
                </span>
                <input
                    id='password'
                    type={show ? 'text' : 'password'}
                    autoComplete='off'
                    className={`${ui.input} pl-9 pr-10`}
                    value={value}
                    onChange={onChange}
                    placeholder='Enter passphrase used for encryption and decryption'
                />
                <button
                    type='button'
                    onClick={() => setShow((s) => !s)}
                    aria-label={show ? 'Hide password' : 'Show password'}
                    className='absolute inset-y-0 right-5 my-auto flex h-7 w-7 items-center justify-center text-zinc-500 hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'
                >
                    <Icon name={show ? 'eyeOff' : 'eye'} className='h-4 w-4' />
                </button>
            </div>
        </section>
    )
}
export default PasswordField
