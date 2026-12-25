import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { Link } from "../nav"
import { Ecosystem } from "../parts/Ecosystem"
import { Inflow } from "../parts/Inflow"
import { Mark } from "../parts/Mark"
import { FeatureTabs, Phone, useFeatures } from "../parts/Phone"
import { PLAY_APP, YOUTUBE } from "../site"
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
    const features = useFeatures()
    return (
        <>
            <section className="hero" data-tone="light">
                <h1>Apps, tools and software from India</h1>
                <Mark>
                    <Inflow />
                </Mark>
                <div className="lede">
                    <p>Compilage is an independent software maker. We make Bynox, a private password manager for Android.</p>
                    <div className="actions">
                        <Link className="btn main" to="/bynox">
                            Meet Bynox
                        </Link>
                        <a className="btn" href={YOUTUBE}>
                            Watch on YouTube
                        </a>
                    </div>
                </div>
                <Way className="right" />
            </section>

            <section className="vault" data-tone="teal">
                <h2>Your passwords stay with you</h2>
                <div className="wrap">
                    <Way className="c-top" />
                    <Phone {...features} />
                    <Way className="c-bottom" />
                </div>
                <div className="side">
                    <FeatureTabs {...features} />
                    <div className="actions">
                        <a className="btn main" href={PLAY_APP}>
                            Get Bynox on Google Play
                        </a>
                        <Link className="btn" to="/bynox">
                            See how it works
                        </Link>
                    </div>
                    <p className="cap">Illustrations with sample data</p>
                </div>
            </section>

            <div className="rail" data-tone="light">
                <Way className="left" />
            </div>
            <Ecosystem title="The Bynox ecosystem" />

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
