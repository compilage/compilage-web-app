import { useReducedMotion } from "motion/react"
import { createContext, useContext, useState, type ReactNode } from "react"

const Still = createContext({ still: false, paused: false, reduced: false, toggle: () => {} })

export function StillProvider({ children }: { children: ReactNode }) {
    const reduced = !!useReducedMotion()
    const [paused, setPaused] = useState(false)
    return (
        <Still.Provider value={{ still: paused || reduced, paused, reduced, toggle: () => setPaused((p) => !p) }}>
            {children}
        </Still.Provider>
    )
}

/** `still` is true when looping motion must not run. */
export const useStill = () => useContext(Still)
