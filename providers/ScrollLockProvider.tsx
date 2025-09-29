'use client'

import { createContext, useContext, useEffect, useState } from 'react'

const ScrollLockContext = createContext<{
    locked: boolean
    setLocked: (value: boolean) => void
}>({
    locked: false,
    setLocked: () => { },
})

export const useScrollLock = () => useContext(ScrollLockContext)

export const ScrollLockProvider = ({ children }: { children: React.ReactNode }) => {
    const [locked, setLocked] = useState(false)

    useEffect(() => {
        document.body.style.overflow = locked ? 'hidden' : 'auto'
        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [locked])

    return (
        <ScrollLockContext.Provider value={{ locked, setLocked }}>
            {children}
        </ScrollLockContext.Provider>
    )
}
