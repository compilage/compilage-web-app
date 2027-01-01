import { animate, AnimatePresence, motion, useInView } from "motion/react"
import { useContext, useEffect, useRef, useState, type KeyboardEvent } from "react"
import { useStill } from "../still"
import { Whole } from "../whole"

const EASE = [0.2, 0.7, 0.2, 1] as const
const NOISE = "#%&*+=?@$"
const mask = (t: string) => t.replace(/\S/g, "•")

function Secret({ text, delay }: { text: string; delay: number }) {
    const ref = useRef<HTMLSpanElement>(null)
    const { reduced } = useStill()
    useEffect(() => {
        const el = ref.current!
        if (reduced) return
        const n = text.length
        const c = animate(0, [0, n + 5, n + 5, 0], {
            duration: 3.6,
            times: [0, 0.35, 0.72, 1],
            delay,
            ease: "linear",
            onUpdate: (v) => {
                let out = ""
                for (let i = 0; i < n; i++)
                    out += text[i] === " " ? " " : i < v - 5 ? text[i] : i < v ? NOISE[(i * 7 + Math.floor(v * 3)) % NOISE.length] : "•"
                el.textContent = out
            },
        })
        return () => c.stop()
    }, [text, delay, reduced])
    return <span ref={ref}>{mask(text)}</span>
}

const VAULT = [
    ["E", "Email", "meera@example.com"],
    ["S", "Shopping", "Mango-Tiger-82"],
    ["B", "Bank card", "4000 0000 0000"],
    ["T", "Travel", "Cedar-Kite-47"],
]

const Vault = () => (
    <div className="list">
        {VAULT.map(([k, name, secret], i) => (
            <motion.div className="item" key={k} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.45, ease: EASE }}>
                <i>{k}</i>
                <div>
                    {name}
                    <Secret text={secret} delay={0.7 + i * 0.12} />
                </div>
            </motion.div>
        ))}
    </div>
)

const PRINT = ["M14 62V50a36 36 0 0 1 72 0v14", "M28 84V50a22 22 0 0 1 44 0v26", "M42 98V50a8 8 0 0 1 16 0v44"]

const Unlock = () => (
    <div className="mid">
        <svg className="print" viewBox="0 0 100 110">
            {PRINT.map((d, i) => (
                <motion.path key={d} d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.18, ease: "easeInOut" }} />
            ))}
        </svg>
        <div className="pin">
            {[0, 1, 2, 3].map((i) => (
                <motion.i key={i} initial={{ scale: 0.45, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5, visualDuration: 0.25, delay: 1.2 + i * 0.16 }} />
            ))}
        </div>
        <motion.div className="ok" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.35, visualDuration: 0.4, delay: 2 }}>
            Unlocked
        </motion.div>
    </div>
)

function Score() {
    const num = useRef<SVGTextElement>(null)
    const { reduced } = useStill()
    useEffect(() => {
        if (reduced) return
        const c = animate(0, 76, { duration: 1.6, delay: 0.2, ease: EASE, onUpdate: (v) => (num.current!.textContent = String(Math.round(v))) })
        return () => c.stop()
    }, [reduced])
    return (
        <div className="list">
            <svg className="score" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" stroke="#1b5a53" />
                <motion.circle cx="60" cy="60" r="50" stroke="#7fe0cd" transform="rotate(-90 60 60)" initial={{ pathLength: 0 }} animate={{ pathLength: 0.76 }} transition={{ duration: 1.6, delay: 0.2, ease: EASE }} />
                <text ref={num} x="60" y="72" textAnchor="middle">
                    76
                </text>
            </svg>
            {[
                ["1", "Weak password", "Change it now"],
                ["2", "Reused twice", "Next"],
            ].map(([k, a, b], i) => (
                <motion.div className="item" key={k} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", bounce: 0.2, visualDuration: 0.45, delay: 1.3 + i * 0.18 }}>
                    <i>{k}</i>
                    <div>
                        {a}
                        <span>{b}</span>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

const Padlock = () => (
    <svg viewBox="0 0 24 28">
        <path d="M5 11V8a7 7 0 0 1 14 0v3h2v15H3V11zm3 0h8V8a4 4 0 0 0-8 0z" />
    </svg>
)

const Restore = () => (
    <div className="mid">
        <div className="move">
            <div>
                <Padlock />
            </div>
            <span>
                {[0, 1, 2].map((i) => (
                    <motion.i key={i} initial={{ x: "-3.4em", opacity: 0 }} animate={{ x: "3.4em", opacity: [0, 1, 1, 0] }} transition={{ duration: 0.8, delay: 0.3 + i * 0.22, repeat: 1, ease: "easeInOut" }} />
                ))}
            </span>
            <motion.div initial={{ opacity: 0.35 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.3 }}>
                <Padlock />
            </motion.div>
        </div>
        <motion.div className="ok" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", bounce: 0.35, visualDuration: 0.4, delay: 2.2 }}>
            Vault restored
        </motion.div>
    </div>
)

const FEATURES = [
    { title: "No cloud, no account", text: "Your vault stays on your phone. We never receive it.", scene: Vault },
    { title: "Only you can open it", text: "Unlock with your master password, a PIN or your fingerprint.", scene: Unlock },
    { title: "See what to fix first", text: "Weak and reused passwords, listed in order.", scene: Score },
    { title: "New phone, same vault", text: "Make an encrypted backup, then restore it on your new Android phone.", scene: Restore },
]

export function useFeatures() {
    const [at, setAt] = useState(0)
    const [auto, setAuto] = useState(true)
    const phone = useRef<HTMLDivElement>(null)
    const inView = useInView(phone, { amount: 0.5 })
    const { still } = useStill()

    useEffect(() => {
        if (!auto || still || !inView) return
        const t = setTimeout(() => setAt((i) => (i + 1) % FEATURES.length), 5600)
        return () => clearTimeout(t)
    }, [at, auto, still, inView])

    const pick = (i: number) => {
        setAuto(false)
        setAt((i + FEATURES.length) % FEATURES.length)
    }
    return { at, pick, phone, inView }
}
type Features = ReturnType<typeof useFeatures>

export function Phone({ at, phone, inView }: Features) {
    const Scene = FEATURES[at].scene
    if (useContext(Whole)) return null
    return (
        <div className="phone" ref={phone} id="phone" role="tabpanel" aria-labelledby={`tab${at}`}>
            <div className="screen" aria-hidden="true">
                <AnimatePresence mode="popLayout" initial={false}>
                    {inView && (
                        <motion.div
                            key={at}
                            className="scene"
                            initial={{ opacity: 0, x: "35%" }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: "-35%" }}
                            transition={{ type: "spring", bounce: 0.1, visualDuration: 0.45 }}
                        >
                            <Scene />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <p className="sr">{FEATURES[at].text}</p>
        </div>
    )
}

export function FeatureTabs({ at, pick }: Features) {
    const list = useRef<HTMLDivElement>(null)
    const key = (e: KeyboardEvent) => {
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
        if (!step) return
        e.preventDefault()
        pick(at + step)
        ;(list.current!.children[(at + step + FEATURES.length) % FEATURES.length] as HTMLElement).focus()
    }
    if (useContext(Whole))
        return (
            <ul>
                {FEATURES.map((f) => (
                    <li key={f.title}>
                        {f.title}. {f.text}
                    </li>
                ))}
            </ul>
        )
    return (
        <div>
            <div className="tabs" role="tablist" aria-label="Bynox features" aria-orientation="vertical" ref={list} onKeyDown={key}>
                {FEATURES.map((f, i) => (
                    <button key={f.title} role="tab" id={`tab${i}`} aria-controls="phone" aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => pick(i)}>
                        {i === at && <motion.i layoutId="feature" transition={{ type: "spring", bounce: 0.25, visualDuration: 0.4 }} />}
                        <span>{f.title}</span>
                    </button>
                ))}
            </div>
            <div className="tabtext" aria-hidden="true">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.p key={at} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
                        {FEATURES[at].text}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>
    )
}

