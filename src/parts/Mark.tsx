import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { useEffect, type ReactNode } from "react"
import { useStill } from "../still"

const OUTER = "M648 298A229 229 0 1 0 648 726"
const MIDDLE = "M617 358A163 163 0 1 0 617 666"
const INNER = "M592 419.3A96 96 0 1 0 592 604.7"

export const MarkIcon = () => (
    <svg viewBox="300 246 464 532" aria-hidden="true" fill="none" strokeLinecap="round">
        <path d={OUTER} stroke="#8a6cf0" strokeWidth="46" />
        <path d={MIDDLE} stroke="var(--arc)" strokeWidth="32" />
        <path d={INNER} stroke="#4c93f2" strokeWidth="26" />
        <path d="M680 452H720M680 572H720" stroke="#8a6cf0" strokeWidth="22" />
        <path d="M680 512H742" stroke="#4c93f2" strokeWidth="22" />
    </svg>
)

function Arc({ d, stroke, width, delay, turn }: { d: string; stroke: string; width: number; delay: number; turn: ReturnType<typeof useSpring> }) {
    return (
        <motion.g style={{ rotate: turn, transformBox: "view-box", originX: "266px", originY: "266px" }}>
            <motion.path
                d={d}
                transform="translate(-300 -246)"
                stroke={stroke}
                strokeWidth={width}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay, ease: [0.6, 0, 0.15, 1] }}
            />
        </motion.g>
    )
}

/** The logo at hero size. Its three output lines are drawn by the page track. */
export function Mark({ children }: { children?: ReactNode }) {
    const { still } = useStill()
    const pointer = useMotionValue(0)
    const spring = useSpring(pointer, { stiffness: 60, damping: 14 })
    const outer = useTransform(spring, [-1, 1], [-14, 14])
    const middle = useTransform(spring, [-1, 1], [22, -22])
    const inner = useTransform(spring, [-1, 1], [-34, 34])

    useEffect(() => {
        if (still) {
            pointer.set(0)
            return
        }
        const move = (e: PointerEvent) => {
            if (e.pointerType === "mouse") pointer.set((e.clientY / innerHeight) * 2 - 1)
        }
        addEventListener("pointermove", move, { passive: true })
        return () => removeEventListener("pointermove", move)
    }, [pointer, still])

    return (
        <div className="mark">
            {children}
            <svg viewBox="0 0 464 532" role="img" aria-label="Compilage logo" data-start="mark" fill="none" strokeLinecap="round">
                <Arc d={OUTER} stroke="#8a6cf0" width={42} delay={0} turn={outer} />
                <Arc d={MIDDLE} stroke="var(--arc)" width={27} delay={0.1} turn={middle} />
                <Arc d={INNER} stroke="#9cc2fb" width={20} delay={0.2} turn={inner} />
            </svg>
        </div>
    )
}
