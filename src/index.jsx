import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'

import App from './App.jsx'
import Landing from './pages/Landing.jsx'
import Embed from './pages/Embed.jsx'
import Extract from './pages/Extract.jsx'

import './styles/style.css'

createRoot(document.getElementById('root')).render(
    <HashRouter>
        <Routes>
            <Route element={<App />}>
                <Route index element={<Landing />} />
                <Route path='embed' element={<Embed />} />
                <Route path='extract' element={<Extract />} />
                <Route path='*' element={<Navigate to='/' replace />} />
            </Route>
        </Routes>
    </HashRouter>,
)
