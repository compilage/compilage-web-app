import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react"

const SLIDE = { type: "spring", bounce: 0.2, visualDuration: 0.35 } as const

export function Copy({ text, label, failed, className = "" }: { text: string; label: string; failed: string; className?: string }) {
    const [state, setState] = useState<"idle" | "done" | "failed">("idle")
    useEffect(() => {
        if (state === "idle") return
        const t = setTimeout(() => setState("idle"), 2200)
        return () => clearTimeout(t)
    }, [state])
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text)
            setState("done")
        } catch {
            setState("failed")
        }
    }
    return (
        <button type="button" className={`btn copy ${className}`} onClick={copy} aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={state} initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -22, opacity: 0 }} transition={SLIDE}>
                    {{ idle: label, done: "Copied", failed }[state]}
                </motion.span>
            </AnimatePresence>
        </button>
    )
}
