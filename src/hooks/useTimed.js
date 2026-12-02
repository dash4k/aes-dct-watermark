import React from 'react'
import toast from 'react-hot-toast'

const useTimed = () => {
    const [busy, setBusy] = React.useState(false)

    const timed = React.useCallback(async (label, fn) => {
        setBusy(true)
        const toastId = toast.loading(label + '...')
        const start = performance.now()
        try {
            await fn()
            toast.success(
                `${label} finished (${Math.round(performance.now() - start)} ms)`,
                { id: toastId },
            )
        } catch (err) {
            toast.error(err.message, { id: toastId })
        } finally {
            setBusy(false)
        }
    }, [])

    return [busy, timed]
}

export default useTimed
