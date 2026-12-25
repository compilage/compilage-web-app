import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react"
import { EMAIL, GITHUB, mailto, PLAY_DEV, YOUTUBE } from "../site"
import { Way } from "../Track"

const TOPICS = [
    ["Help with Bynox", "Help with Bynox"],
    ["Report a security problem", "Security report"],
    ["Work with us", "Working together"],
    ["Something else", "Hello Compilage"],
]
const PLACES = [
    ["YouTube", YOUTUBE],
    ["GitHub", GITHUB],
    ["Google Play", PLAY_DEV],
]
const SLIDE = { type: "spring", bounce: 0.2, visualDuration: 0.35 } as const

const Arrow = () => (
    <motion.svg viewBox="0 0 48 24" aria-hidden="true" variants={{ rest: { x: 0 }, over: { x: 14 } }} transition={SLIDE}>
        <path d="M3 12h40M33 3l10 9-10 9" />
    </motion.svg>
)

const Row = ({ href, name }: { href: string; name: string }) => (
    <motion.a href={href} initial="rest" animate="rest" whileHover="over" whileFocus="over">
        <motion.span variants={{ rest: { x: 0 }, over: { x: 14 } }} transition={SLIDE}>
            {name}
        </motion.span>
        <Arrow />
    </motion.a>
)

function Copy() {
    const [state, setState] = useState<"idle" | "done" | "failed">("idle")
    useEffect(() => {
        if (state === "idle") return
        const t = setTimeout(() => setState("idle"), 2200)
        return () => clearTimeout(t)
    }, [state])
    const label = { idle: "Copy email", done: "Copied", failed: "Select the address to copy" }[state]
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL)
            setState("done")
        } catch {
            setState("failed")
        }
    }
    return (
        <button className="btn main copy" onClick={copy} aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={state} initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -22, opacity: 0 }} transition={SLIDE}>
                    {label}
                </motion.span>
            </AnimatePresence>
        </button>
    )
}

export const Contact = () => (
    <>
        <section className="chero" data-tone="light">
            <h1>How can we help?</h1>
            <p>Pick a topic and your email app opens, ready to write.</p>
            <div className="rail">
                <i className="way enter" data-start="right" aria-hidden="true" />
                <Way className="right" />
            </div>
            <div className="topics">
                {TOPICS.map(([name, subject]) => (
                    <Row key={name} name={name} href={mailto(subject)} />
                ))}
            </div>
        </section>
        <section className="direct" data-tone="light">
            <h2>Or write to us directly</h2>
            <div>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <Copy />
            </div>
        </section>
        <section className="places" data-tone="light">
            <div className="rail">
                <Way className="left" />
            </div>
            <h2>Find us elsewhere</h2>
            <div className="topics">
                {PLACES.map(([name, href], i) => (
                    <div key={name}>
                        <i className="end" data-end={i} aria-hidden="true" />
                        <Row name={name} href={href} />
                    </div>
                ))}
            </div>
        </section>
    </>
)
