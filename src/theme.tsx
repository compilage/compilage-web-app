import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"

type Theme = "light" | "dark"
const BAR = { light: "#f3f4fc", dark: "#100e22" }
const system = matchMedia("(prefers-color-scheme: dark)")

const stored = (): Theme | null => {
    try {
        const t = localStorage.getItem("theme")
        return t === "light" || t === "dark" ? t : null
    } catch {
        return null
    }
}
const wanted = (): Theme => stored() ?? (system.matches ? "dark" : "light")

function paint(t: Theme) {
    document.documentElement.dataset.theme = t
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR[t])
}

const SPRING = { type: "spring", bounce: 0.3, visualDuration: 0.4 } as const

export function ThemeButton() {
    const [theme, setTheme] = useState<Theme>(wanted)
    const button = useRef<HTMLButtonElement>(null)
    const reduced = useReducedMotion()

    useEffect(() => {
        const follow = () => {
            const t = wanted()
            paint(t)
            setTheme(t)
        }
        follow()
        system.addEventListener("change", follow)
        addEventListener("storage", follow)
        return () => {
            system.removeEventListener("change", follow)
            removeEventListener("storage", follow)
        }
    }, [])

    const toggle = async () => {
        const next = theme === "dark" ? "light" : "dark"
        const apply = () => {
            paint(next)
            flushSync(() => setTheme(next))
        }
        try {
            localStorage.setItem("theme", next)
        } catch {}
        if (reduced || !document.startViewTransition) return apply()

        const b = button.current!.getBoundingClientRect()
        const x = b.left + b.width / 2
        const y = b.top + b.height / 2
        const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
        const view = document.startViewTransition(apply)
        try {
            await view.ready
        } catch {
            return
        }
        document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
            { duration: 650, easing: "cubic-bezier(.6,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
        )
    }

    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    return (
        <button className="round" ref={button} onClick={toggle} aria-label={label} title={label}>
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.svg
                    key={theme}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    initial={{ rotate: -90, scale: 0.3, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.3, opacity: 0 }}
                    transition={SPRING}
                >
                    {theme === "dark" ? (
                        <>
                            <circle cx="12" cy="12" r="5" />
                            <path d="M12 1.5v2.6M12 19.9v2.6M1.5 12h2.6M19.9 12h2.6M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
                        </>
                    ) : (
                        <path d="M20 14.2A8.4 8.4 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2z" />
                    )}
                </motion.svg>
            </AnimatePresence>
        </button>
    )
}
