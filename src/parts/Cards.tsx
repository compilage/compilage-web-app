import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { useRef } from "react"
import { useStill } from "../still"
import { Way } from "../Track"
import { VALUES } from "./Values"

/** The track's light through one card. It sweeps right to left, as the track does. */
function Streak({ sweep, index }: { sweep: MotionValue<number>; index: number }) {
    const { reduced } = useStill()
    const from = 0.1 + (2 - index) * 0.28
    const scaleX = useTransform(sweep, [from, from + 0.26], [0, 1])
    return <motion.i className="streak" aria-hidden="true" style={{ scaleX: reduced ? 1 : scaleX, originX: 1 }} />
}

/** The principles on frosted cards. The frost is painted, not a live blur, to keep scrolling smooth. */
export function Cards() {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.81", "start 0.53"] })
    const sweep = useSpring(scrollYProgress, { stiffness: 170, damping: 34 })
    return (
        <div className="cards" ref={ref}>
            <Way className="behind" />
            {VALUES.map(({ icon: Icon, title, text }, i) => (
                <div className="card" key={title}>
                    <Streak sweep={sweep} index={i} />
                    <Icon />
                    <h3>{title}</h3>
                    <p>{text}</p>
                </div>
            ))}
        </div>
    )
}
