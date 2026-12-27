import { motion, useInView } from "motion/react"
import { useRef, type MouseEvent } from "react"
import { Link } from "../nav"
import { Cards } from "../parts/Cards"
import { Inflow } from "../parts/Inflow"
import { Mark } from "../parts/Mark"
import { Projects } from "../parts/Projects"
import { YOUTUBE } from "../site"
import { useStill } from "../still"
import { Way } from "../Track"

const SERIES = ["Building Bynox", "Security & Privacy Explained", "Android & Kotlin Dev Logs"]

function Timeline() {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref)
    const arrived = useInView(ref, { once: true, amount: 0.7 })
    const { still } = useStill()
    return (
        <div className="timeline" ref={ref}>
            {SERIES.map((name, i) => (
                <div className="row" key={name}>
                    <i className="end" data-end={i} aria-hidden="true" />
                    <motion.a
                        className="clip"
                        href={YOUTUBE}
                        initial={{ clipPath: "inset(0% 100% 0% 0% round 14px)" }}
                        animate={arrived ? { clipPath: "inset(0% 0% 0% 0% round 14px)" } : undefined}
                        transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.6, 0, 0.15, 1] }}
                    >
                        {name}
                    </motion.a>
                </div>
            ))}
            {inView && !still && (
                <motion.div className="playhead" aria-hidden="true" initial={{ x: "0%" }} animate={{ x: "100%" }} transition={{ duration: 14, ease: "linear", repeat: Infinity }} />
            )}
        </div>
    )
}

export function Home() {
    const { reduced } = useStill()
    // Handled here because a plain hash link would trigger the page transition.
    const toProjects = (e: MouseEvent) => {
        e.preventDefault()
        const section = document.getElementById("projects")!
        section.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })
        section.querySelector("h2")!.focus({ preventScroll: true })
    }
    return (
        <>
            <section className="hero" data-tone="light">
                <h1>Apps, tools and software from India</h1>
                <Mark>
                    <Inflow />
                </Mark>
                <div className="lede">
                    <p>Compilage is a software design company in India. We design and build our own apps, starting with Android.</p>
                    <div className="actions">
                        <a className="btn main" href="#projects" onClick={toProjects}>
                            See our projects
                        </a>
                        <a className="btn" href={YOUTUBE}>
                            Watch on YouTube
                        </a>
                    </div>
                </div>
                <Way className="right" />
            </section>

            <section className="company" data-tone="company">
                <h2>We make software you can trust with private things</h2>
                <p>Three principles guide everything we design and build.</p>
                <Cards />
                <div className="actions">
                    <Link className="btn main" to="/about">
                        More about Compilage
                    </Link>
                    <Link className="btn" to="/start">
                        Start a project
                    </Link>
                </div>
                <Way className="left below" />
            </section>

            <div className="rail" data-tone="light" />
            <Projects />

            <section className="videos" data-tone="light">
                <h2>See how we build it</h2>
                <p>Dev logs, Android and Kotlin lessons, and security explained simply.</p>
                <Timeline />
                <a className="btn main" href={YOUTUBE}>
                    Visit @compilage
                </a>
            </section>
        </>
    )
}
