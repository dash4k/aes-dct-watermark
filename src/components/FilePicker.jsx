import React from 'react'
import useObjectUrl from '../hooks/useObjectUrl.js'
import Icon from './Icon.jsx'

const formatSize = (bytes) =>
    bytes < 1024 * 1024
        ? `${(bytes / 1024).toFixed(1)} KB`
        : `${(bytes / 1024 / 1024).toFixed(2)} MB`

const FilePicker = ({ file, onFile, onClear, hint }) => {
    const ref = React.useRef(null)
    const [dragging, setDragging] = React.useState(false)
    const [error, setError] = React.useState(null)
    const thumbUrl = useObjectUrl(file)

    const accept = (f) => {
        if (!f) return
        if (!f.type.startsWith('image/')) {
            setError('Selected file is not an image.')
            return
        }
        setError(null)
        onFile(f)
    }
    const open = () => ref.current?.click()
    const onKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            open()
        }
    }
    const onDrop = (e) => {
        e.preventDefault()
        setDragging(false)
        accept(e.dataTransfer.files[0])
    }

    return (
        <div>
            <div
                role='button'
                tabIndex={0}
                aria-label={file ? 'Replace image' : 'Choose an image'}
                onClick={open}
                onKeyDown={onKeyDown}
                onDragOver={(e) => {
                    e.preventDefault()
                    setDragging(true)
                }}
                onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget))
                        setDragging(false)
                }}
                onDrop={onDrop}
                className={`group flex min-h-[88px] cursor-pointer items-center gap-3 border border-dashed p-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${dragging ? 'border-sky-400 bg-sky-400/[0.07]' : 'border-white/[0.16] bg-[#0b0e13] hover:border-sky-400/60 hover:bg-white/[0.02]'}`}
            >
                {file && thumbUrl ? (
                    <img
                        src={thumbUrl}
                        alt=''
                        className='h-14 w-14 shrink-0 border border-white/10 object-cover'
                    />
                ) : (
                    <span className='flex h-14 w-14 shrink-0 items-center justify-center border border-white/[0.08] bg-white/[0.03] text-zinc-500 group-hover:text-sky-300'>
                        <Icon name='image' className='h-5 w-5' />
                    </span>
                )}
                <span className='min-w-0 flex-1'>
                    {file ? (
                        <>
                            <span className='block truncate text-[12px] font-medium text-zinc-200'>
                                {file.name}
                            </span>
                            <span className='mt-1 block font-mono text-[10px] text-zinc-500'>
                                {file.type || 'unknown type'} ·{' '}
                                {formatSize(file.size)}
                            </span>
                            <span className='mt-1 block text-[10px] text-zinc-600'>
                                Click or drop to replace
                            </span>
                        </>
                    ) : (
                        <>
                            <span className='block text-[12px] font-medium text-zinc-200'>
                                {dragging
                                    ? 'Release to select image'
                                    : 'Select an image'}
                            </span>
                            <span className='mt-1 block text-[10px] text-zinc-500'>
                                {hint || 'PNG, JPEG, WebP'} · Click to browse or
                                drag and drop
                            </span>
                        </>
                    )}
                </span>
                {file && onClear && (
                    <button
                        type='button'
                        aria-label='Remove image'
                        onClick={(e) => {
                            e.stopPropagation()
                            setError(null)
                            onClear()
                        }}
                        className='flex h-7 w-7 shrink-0 items-center justify-center text-zinc-500 hover:bg-white/10 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'
                    >
                        <Icon name='close' className='h-4 w-4' />
                    </button>
                )}
                <input
                    ref={ref}
                    type='file'
                    accept='image/*'
                    hidden
                    onChange={(e) => {
                        accept(e.target.files[0])
                        e.target.value = ''
                    }}
                />
            </div>
            {error && (
                <p role='alert' className='mt-2 text-[11px] text-red-400'>
                    {error}
                </p>
            )}
        </div>
    )
}
export default FilePicker
