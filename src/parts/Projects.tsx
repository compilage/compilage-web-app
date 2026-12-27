import { animate, motion, useInView, useMotionValue } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { Link } from "../nav"
import { useStill } from "../still"

function Dots() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref)
    const { still } = useStill()
    const run = inView && !still
    return (
        <div className="dots" ref={ref} aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
                <motion.i
                    key={i}
                    animate={{ y: run ? ["0%", "-90%", "0%"] : "0%" }}
                    transition={run ? { duration: 0.9, delay: i * 0.09, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" } : { duration: 0.2 }}
                />
            ))}
        </div>
    )
}

function Code() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref)
    const { still } = useStill()
    const [code, setCode] = useState("482916")
    const left = useMotionValue(1)

    useEffect(() => {
        if (still || !inView) return
        const c = animate(left, [1, 0], {
            duration: 8,
            ease: "linear",
            onComplete: () => setCode(String(Math.floor(100000 + Math.random() * 900000))),
        })
        return () => c.stop()
    }, [code, still, inView, left])

    return (
        <div className="code" ref={ref} aria-hidden="true">
            <span>
                {[...code].map((d, i) => (
                    <motion.b key={`${code}${i}`} initial={{ y: "45%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", bounce: 0.3, visualDuration: 0.35, delay: i * 0.04 }}>
                        {d}
                    </motion.b>
                ))}
            </span>
            <svg viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="18" />
                <motion.circle cx="22" cy="22" r="18" transform="rotate(-90 22 22)" style={{ pathLength: left }} />
            </svg>
        </div>
    )
}

/** A reply being written: the dots pulse in turn. */
function Reply() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref)
    const { still } = useStill()
    const run = inView && !still
    return (
        <div className="reply" ref={ref} aria-hidden="true">
            {[0, 1, 2].map((i) => (
                <motion.i
                    key={i}
                    animate={{ y: run ? ["0%", "-55%", "0%"] : "0%" }}
                    transition={run ? { duration: 0.7, delay: i * 0.14, repeat: Infinity, repeatDelay: 0.9, ease: "easeInOut" } : { duration: 0.2 }}
                />
            ))}
        </div>
    )
}

/** Every Compilage project, shown on Home and About. */
export const Projects = () => (
    <section className="eco" id="projects" data-tone="light">
        <h2 tabIndex={-1}>Our projects</h2>
        <h3>The Bynox ecosystem</h3>
        <Link className="stop live" to="/bynox">
            <i className="station" aria-hidden="true" />
            <div>
                <h4>Password Manager</h4>
                <p>Live on Google Play</p>
            </div>
            <Dots />
        </Link>
        <div className="stop">
            <i className="station" aria-hidden="true" />
            <div>
                <h4>Authenticator</h4>
                <p>Planned next</p>
            </div>
            <Code />
        </div>
        <h3>Som</h3>
        <div className="stop som">
            <i className="station" aria-hidden="true" />
            <div>
                <h4>Personal Assistant</h4>
                <p>Works offline on Android</p>
                <span className="tag">Work in progress</span>
            </div>
            <Reply />
        </div>
    </section>
)
