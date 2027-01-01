import { AnimatePresence, motion, useInView } from "motion/react"
import { useContext, useRef, useState } from "react"
import { jump } from "../nav"
import { FeatureTabs, Phone, useFeatures } from "../parts/Phone"
import { Code } from "../parts/Projects"
import { Screens } from "../parts/Screens"
import { Shield } from "../parts/Shield"
import { BYNOX, PLAY_APP } from "../site"
import { useStill } from "../still"
import { Way } from "../Track"
import { Whole } from "../whole"

const SNAP = { type: "spring", bounce: 0.35, visualDuration: 0.4 } as const

function WrongSite() {
    const ref = useRef<HTMLDivElement>(null)
    const seen = useInView(ref, { once: true, amount: 0.7 })
    return (
        <div className="panel glass site" ref={ref} aria-hidden="true">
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
    <motion.div className="panel glass log" aria-hidden="true" initial="off" whileInView="on" viewport={{ once: true, amount: 0.6 }}>
        {LOG.map(([a, b], i) => (
            <motion.div key={a} variants={{ off: { opacity: 0, x: -36 }, on: { opacity: 1, x: 0 } }} transition={{ type: "spring", bounce: 0.15, visualDuration: 0.45, delay: 0.2 + i * 0.22 }}>
                {a}
                <span>{b}</span>
            </motion.div>
        ))}
    </motion.div>
)

const FAQ = [
    ["Can Compilage see my passwords?", "No. Your vault stays on your phone and is never sent to us. The app does send crash reports, which our privacy policy describes."],
    ["Is it free?", "It’s free to install. Premium features are available as one-time purchases."],
    ["How do I unlock it?", "With your master password, a PIN or your fingerprint. Sensitive actions ask for your master password."],
    ["What if I change my phone?", "Make an encrypted backup, then restore it on your new Android phone."],
]

function Questions() {
    const [open, setOpen] = useState(0)
    const whole = useContext(Whole)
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
                            {(open === i || whole) && (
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

function Vault() {
    const features = useFeatures()
    return (
        <section className="vault" id="password-manager" data-tone="teal">
            <div className="head">
                <h2 tabIndex={-1}>Password Manager</h2>
                <p>Your passwords and cards stay with you, encrypted on your Android phone.</p>
                <div className="actions">
                    <a className="btn main" href={PLAY_APP}>
                        Get it on Google Play
                    </a>
                    <a className="btn" href={BYNOX}>
                        Visit the Bynox website
                    </a>
                </div>
            </div>
            <div className="wrap">
                <Way className="c-top" />
                <Phone {...features} />
                <Way className="c-bottom" />
            </div>
            <div className="side glass">
                <FeatureTabs {...features} />
                <p className="cap">Illustrations with sample data</p>
            </div>
        </section>
    )
}

export function Bynox() {
    const { reduced } = useStill()
    return (
        <>
            <section className="bhero" data-tone="teal">
                <div>
                    <h1>Bynox Ecosystem</h1>
                    <p>Security apps for Android, built on one security base.</p>
                    <ul className="pair">
                        <li>
                            <a href="#password-manager" onClick={jump("password-manager", reduced)}>
                                Password Manager <span>Live on Google Play</span>
                            </a>
                        </li>
                        <li>
                            <a href="#authenticator" onClick={jump("authenticator", reduced)}>
                                Authenticator <span>Planned next</span>
                            </a>
                        </li>
                    </ul>
                </div>
                <Shield />
                <Way className="right turn" />
            </section>

            <Vault />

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
                <p className="cap">Illustrations with sample data</p>
                <div className="rail wide">
                    <Way className="right" />
                </div>
                <h2>Inside the app</h2>
                <Screens />
                <p className="cap">Recreated app screens with sample data</p>
                <div className="rail wide">
                    <Way className="left" />
                </div>
                <div className="road">
                    <h2>Two apps, one security base</h2>
                    <div className="stop live">
                        <i className="station" data-stop="" aria-hidden="true" />
                        <div>
                            <h3>Password Manager</h3>
                            <p>Live on Google Play</p>
                            <ul>
                                <li>Keeps passwords and cards encrypted on your phone</li>
                                <li>Unlocks with your master password, a PIN or your fingerprint</li>
                                <li>Free to install, with premium features as one-time purchases</li>
                            </ul>
                            <div className="actions">
                                <a className="btn main" href={PLAY_APP}>
                                    Get it on Google Play
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="stop todo" id="authenticator">
                        <i className="station" aria-hidden="true" />
                        <div>
                            <h3 tabIndex={-1}>Authenticator</h3>
                            <p>Planned next</p>
                            <ul>
                                <li>Built on the same security base as Password Manager</li>
                                <li>Not released yet</li>
                            </ul>
                        </div>
                        <Code />
                    </div>
                </div>
            </section>

            <section className="ask" data-tone="light">
                <h2>Quick answers</h2>
                <Questions />
            </section>
        </>
    )
}
