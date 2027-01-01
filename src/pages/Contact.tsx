import { motion } from "motion/react"
import { Link } from "../nav"
import { Copy } from "../parts/Copy"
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

const PageLink = motion.create(Link)

const Row = ({ href, name }: { href: string; name: string }) => {
    const inside = (
        <>
            <motion.span variants={{ rest: { x: 0 }, over: { x: 14 } }} transition={SLIDE}>
                {name}
            </motion.span>
            <Arrow />
        </>
    )
    const hover = { initial: "rest", animate: "rest", whileHover: "over", whileFocus: "over" }
    return href.startsWith("/") ? (
        <PageLink to={href} {...hover}>
            {inside}
        </PageLink>
    ) : (
        <motion.a href={href} {...hover}>
            {inside}
        </motion.a>
    )
}

export const Contact = () => (
    <>
        <section className="chero" data-tone="light">
            <h1>How can we help?</h1>
            <p>Start a project here, or pick a topic and your email app opens, ready to write.</p>
            <div className="rail">
                <i className="way enter" data-start="right" aria-hidden="true" />
                <Way className="right" />
            </div>
            <div className="topics">
                <Row name="Build a website or app" href="/start" />
                {TOPICS.map(([name, subject]) => (
                    <Row key={name} name={name} href={mailto(subject)} />
                ))}
            </div>
        </section>
        <section className="direct" data-tone="light">
            <h2>Or write to us directly</h2>
            <div>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <Copy className="main" text={EMAIL} label="Copy email" failed="Select the address to copy" />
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
