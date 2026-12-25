import { AnimatePresence, motion, useInView, useMotionTemplate, useSpring, useTransform } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { PLAY_APP } from "../site"
import { useStill } from "../still"
import { Way } from "../Track"

const SNAP = { type: "spring", bounce: 0.35, visualDuration: 0.4 } as const

function Lock() {
    const [open, setOpen] = useState(true)
    useEffect(() => {
        const t = setTimeout(() => setOpen(false), 1100)
        return () => clearTimeout(t)
    }, [])
    return (
        <button className="lock" onClick={() => setOpen((o) => !o)} aria-pressed={open} aria-label="Open the lock">
            <svg viewBox="0 0 400 470" fill="none" aria-hidden="true">
                <motion.g initial={{ y: -58 }} animate={{ y: open ? -58 : 0 }} transition={SNAP}>
                    {[
                        [128, "#3a9b8d"],
                        [94, "#7fe0cd"],
                        [60, "#3a9b8d"],
                    ].map(([r, stroke], i) => (
                        <motion.path
                            key={r}
                            d={`M${200 - +r} 330V200a${r} ${r} 0 0 1 ${+r * 2} 0V330`}
                            stroke={stroke as string}
                            strokeWidth="22"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.6, 0, 0.15, 1] }}
                        />
                    ))}
                </motion.g>
                <rect x="36" y="222" width="328" height="236" rx="46" fill="#d5fff7" />
                <motion.g initial={{ rotate: 90 }} animate={{ rotate: open ? 90 : 0 }} transition={SNAP}>
                    <rect x="150" y="290" width="100" height="100" fill="#d5fff7" />
                    <circle cx="200" cy="322" r="22" fill="#0a3531" />
                    <path d="M200 326v48" stroke="#0a3531" strokeWidth="20" strokeLinecap="round" />
                </motion.g>
            </svg>
            <i className="lock-out" data-start="down" />
        </button>
    )
}

function WrongSite() {
    const ref = useRef<HTMLDivElement>(null)
    const seen = useInView(ref, { once: true, amount: 0.7 })
    return (
        <div className="panel site" ref={ref} aria-hidden="true">
            <div className="url">
                shop
                <motion.b initial={{ backgroundColor: "rgba(234,127,127,0)" }} animate={seen ? { backgroundColor: "rgba(234,127,127,1)", color: "#2b0b0b" } : {}} transition={{ delay: 0.5, duration: 0.3 }}>
                    -login
                </motion.b>
                .example
            </div>
            <div className="field">
                Password<span>••••••••••</span>
            </div>
            <motion.div className="warn" initial={{ opacity: 0, y: 40 }} animate={seen ? { opacity: 1, y: 0 } : {}} transition={{ ...SNAP, delay: 0.9 }}>
                Stop. This login was saved for shop.example
            </motion.div>
        </div>
    )
}

const LOG = [
    ["Unlocked", "Fingerprint"],
    ["Password changed", "Email"],
    ["Backup saved", "Encrypted"],
]

const Log = () => (
    <motion.div className="panel log" aria-hidden="true" initial="off" whileInView="on" viewport={{ once: true, amount: 0.6 }}>
        {LOG.map(([a, b], i) => (
            <motion.div key={a} variants={{ off: { opacity: 0, x: -36 }, on: { opacity: 1, x: 0 } }} transition={{ type: "spring", bounce: 0.15, visualDuration: 0.45, delay: 0.2 + i * 0.22 }}>
                {a}
                <span>{b}</span>
            </motion.div>
        ))}
    </motion.div>
)

const Mini = () => (
    <>
        <b />
        <i />
        <i />
        <i />
        <i />
    </>
)

function Theme() {
    const [v, setV] = useState(50)
    const spring = useSpring(50, { stiffness: 420, damping: 36 })
    const clip = useMotionTemplate`inset(0 0 0 ${spring}%)`
    const rest = useTransform(spring, [0, 100], [100, 0])
    const lightClip = useMotionTemplate`inset(0 ${rest}% 0 0)`
    const left = useMotionTemplate`${spring}%`
    return (
        <div className="panel theme">
            <motion.div className="ui light" style={{ clipPath: lightClip }}>
                <Mini />
            </motion.div>
            <motion.div className="ui dark" style={{ clipPath: clip }}>
                <Mini />
            </motion.div>
            <motion.span className="split" style={{ left }} />
            <input
                type="range"
                min="0"
                max="100"
                value={v}
                aria-label="Compare light and dark"
                onChange={(e) => {
                    setV(+e.target.value)
                    spring.set(+e.target.value)
                }}
            />
        </div>
    )
}

const LANGS = [
    ["en", "English"],
    ["hi", "हिन्दी"],
    ["bho", "भोजपुरी"],
    ["ru", "Русский"],
    ["ko", "한국어"],
    ["zh", "中文"],
]

function Languages() {
    const [at, setAt] = useState(0)
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { amount: 0.5 })
    const { still } = useStill()
    useEffect(() => {
        if (still || !inView) return
        const t = setInterval(() => setAt((i) => (i + 1) % LANGS.length), 1500)
        return () => clearInterval(t)
    }, [still, inView])
    return (
        <div className="panel langs" ref={ref}>
            {LANGS.map(([code, name], i) => (
                <span key={code} lang={code} className={i === at ? "on" : ""}>
                    {i === at && <motion.i layoutId="lang" transition={{ type: "spring", bounce: 0.2, visualDuration: 0.45 }} />}
                    <b>{name}</b>
                </span>
            ))}
        </div>
    )
}

const FAQ = [
    ["Can Compilage see my passwords?", "No. Bynox doesn’t collect your data or share it with third parties."],
    ["Is it free?", "It’s free to install. Premium features are available as one-time purchases."],
    ["How do I unlock it?", "With your master password, a PIN or your fingerprint. Sensitive actions ask for your master password."],
    ["What if I change my phone?", "Make an encrypted backup, then restore it on your new Android phone."],
]

function Questions() {
    const [open, setOpen] = useState(0)
    return (
        <div className="faq">
            {FAQ.map(([q, a], i) => (
                <div key={q}>
                    <h3>
                        <button aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                            {q}
                            <motion.svg viewBox="0 0 24 24" aria-hidden="true" animate={{ rotate: open === i ? 45 : 0 }} transition={{ type: "spring", bounce: 0.3, visualDuration: 0.3 }}>
                                <path d="M12 4v16M4 12h16" />
                            </motion.svg>
                        </button>
                    </h3>
                    <div id={`a${i}`}>
                        <AnimatePresence initial={false}>
                            {open === i && (
                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: "spring", bounce: 0, visualDuration: 0.3 }} style={{ overflow: "hidden" }}>
                                    <p>{a}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            ))}
        </div>
    )
}

export const Bynox = () => (
    <>
        <section className="bhero" data-tone="teal">
            <div>
                <h1>Bynox Password Manager</h1>
                <p>Passwords, cards and notes, encrypted on your Android phone.</p>
                <div className="actions">
                    <a className="btn main" href={PLAY_APP}>
                        Get it on Google Play
                    </a>
                </div>
            </div>
            <Lock />
        </section>

        <section className="work" data-tone="bynox">
            <Way className="left" />
            <h2>See it at work</h2>
            <div className="pairs">
                <figure>
                    <WrongSite />
                    <figcaption>Warns you about the wrong site</figcaption>
                </figure>
                <figure>
                    <Log />
                    <figcaption>Shows every unlock and change</figcaption>
                </figure>
            </div>
            <div className="rail wide">
                <Way className="right" />
            </div>
            <div className="pairs flip">
                <figure>
                    <Theme />
                    <figcaption>Light or dark</figcaption>
                </figure>
                <figure>
                    <Languages />
                    <figcaption>Speaks six languages</figcaption>
                </figure>
            </div>
            <p className="cap">Illustrations with sample data</p>
            <div className="rail wide">
                <Way className="left" />
            </div>
            <div className="road">
                <h2>What comes next</h2>
                <div className="stop live">
                    <i className="station" data-stop="" aria-hidden="true" />
                    <div>
                        <h3>Password Manager</h3>
                        <p>Live on Google Play</p>
                    </div>
                </div>
                <div className="stop todo">
                    <i className="station" aria-hidden="true" />
                    <div>
                        <h3>Authenticator</h3>
                        <p>Planned, built on the same security base</p>
                    </div>
                </div>
            </div>
        </section>

        <section className="ask" data-tone="light">
            <h2>Quick answers</h2>
            <Questions />
        </section>
    </>
)
