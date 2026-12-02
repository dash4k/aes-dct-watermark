import React from 'react'
import { Toaster } from 'react-hot-toast'
import { NavLink, Outlet } from 'react-router-dom'
import useInput from './hooks/useInput.js'
import Icon from './components/Icon.jsx'
import './styles/theme.css'

const navClass = ({ isActive }) =>
    `group inline-flex items-center gap-2 border-b-2 px-3 py-3 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
        isActive
            ? 'border-sky-400 text-zinc-100'
            : 'border-transparent text-zinc-500 hover:text-zinc-200'
    }`

const App = () => {
    const [theme, setTheme] = React.useState(() => {
        try {
            return localStorage.getItem('pixelseal-theme') || 'dark'
        } catch {
            return 'dark'
        }
    })
    React.useEffect(() => {
        document.documentElement.dataset.theme = theme
        try {
            localStorage.setItem('pixelseal-theme', theme)
        } catch {
            console.error('Theme Error')
        }
    }, [theme])

    const [password, onPasswordChange] = useInput('')
    const [handoffBlob, setHandoffBlob] = React.useState(null)

    return (
        <div className='app-shell min-h-screen bg-[#090b0f] text-zinc-200 selection:bg-sky-400/25 selection:text-white'>
            <Toaster
                position='bottom-right'
                toastOptions={{
                    className:
                        '!rounded-md !border !border-zinc-700 !bg-[#171b22] !text-zinc-100 !text-xs !shadow-xl',
                    success: {
                        iconTheme: { primary: '#38bdf8', secondary: '#090b0f' },
                    },
                }}
            />
            <header className='sticky top-0 z-30 border-b border-white/[0.07] bg-[#0c0f14]/95 backdrop-blur'>
                <div className='mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6'>
                    <NavLink
                        to='/'
                        className='flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'
                    >
                        <span className='flex h-7 w-7 items-center justify-center border border-sky-400/30 bg-sky-400/10 text-sky-300'>
                            <Icon name='lock' className='h-4 w-4' />
                        </span>
                        <span className='text-[13px] font-semibold tracking-tight text-zinc-100'>
                            PIXEL<span className='text-sky-400'>SEAL</span>
                        </span>
                        <span className='hidden border-l border-zinc-700 pl-3 font-mono text-[10px] uppercase tracking-[.16em] text-zinc-600 sm:inline'>
                            Image steganography
                        </span>
                    </NavLink>
                    <div className='flex items-center gap-2'>
                        <button
                            type='button'
                            onClick={() =>
                                setTheme((current) =>
                                    current === 'dark' ? 'light' : 'dark',
                                )
                            }
                            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                            className='flex h-8 w-8 items-center justify-center text-zinc-400 transition-colors hover:bg-white/6 hover:text-zinc-100 cursor-pointer'
                        >
                            <Icon
                                name={theme === 'dark' ? 'sun' : 'moon'}
                                className='h-4 w-4'
                            />
                        </button>
                        <nav
                            aria-label='Main navigation'
                            className='flex h-full items-center gap-1'
                        >
                            <NavLink to='/embed' className={navClass}>
                                <Icon name='embed' className='h-3.5 w-3.5' />
                                Embed
                            </NavLink>
                            <NavLink to='/extract' className={navClass}>
                                <Icon name='search' className='h-3.5 w-3.5' />
                                Extract
                            </NavLink>
                        </nav>
                    </div>
                </div>
            </header>

            <main className='mx-auto w-full max-w-6xl px-4 pb-16 pt-7 sm:px-6 sm:pt-9'>
                <Outlet
                    context={{
                        password,
                        onPasswordChange,
                        handoffBlob,
                        setHandoffBlob,
                    }}
                />
            </main>

            <footer className='border-t border-white/6'>
                <div className='mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-[11px] text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6'>
                    <span className='font-mono tracking-wide'>
                        PIXELSEAL / CLIENT RUNTIME
                    </span>
                    <span className='inline-flex items-center gap-2'>
                        Processing stays in your browser · No files uploaded
                    </span>
                </div>
            </footer>
        </div>
    )
}

export default App
