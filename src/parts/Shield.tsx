import { motion } from "motion/react"
import { useStill } from "../still"

// Starts on the straight left edge, so the drawn outline joins without a notch.
const SHIELD = "M196 340L196 468C196 680 328 812 512 904C696 812 828 680 828 468L828 212C694 202 594 172 512 118C430 172 330 202 196 212Z"
const SNAP = { type: "spring", bounce: 0.35, visualDuration: 0.4 } as const

/** The Bynox app icon on a glass disc. The outline draws, then the lock closes. */
export function Shield() {
    const { reduced } = useStill()
    const from = <T,>(v: T) => (reduced ? false : v)
    return (
        <div className="shield glass">
            <svg viewBox="150 70 724 880" fill="none" role="img" aria-label="Bynox shield and lock">
                <defs>
                    <linearGradient id="shield-stroke" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#a8f5ea" />
                        <stop offset="0.5" stopColor="#5fd0c0" />
                        <stop offset="1" stopColor="#3aa697" />
                    </linearGradient>
                    <linearGradient id="shield-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#0f3d38" stopOpacity="0.7" />
                        <stop offset="1" stopColor="#082a26" stopOpacity="0.85" />
                    </linearGradient>
                    <linearGradient id="shield-body" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#a4f2e6" />
                        <stop offset="1" stopColor="#4fbfb0" />
                    </linearGradient>
                    <linearGradient id="shield-shackle" gradientUnits="userSpaceOnUse" x1="403" y1="0" x2="621" y2="0">
                        <stop offset="0" stopColor="#6ad6c6" />
                        <stop offset="0.5" stopColor="#b2f7ec" />
                        <stop offset="1" stopColor="#5cc8b8" />
                    </linearGradient>
                    <linearGradient id="shield-sheen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
                        <stop offset="1" stopColor="#fff" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <motion.path d={SHIELD} fill="url(#shield-fill)" initial={from({ opacity: 0 })} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }} />
                <motion.path d={SHIELD} stroke="url(#shield-stroke)" strokeWidth="40" strokeLinejoin="round" initial={from({ pathLength: 0 })} animate={{ pathLength: 1 }} transition={{ duration: 1, ease: [0.6, 0, 0.15, 1] }} />
                <path d={SHIELD} stroke="#d6fff8" strokeOpacity="0.35" strokeWidth="6" strokeLinejoin="round" transform="translate(512 511) scale(.93) translate(-512 -511)" />
                <motion.g initial={from({ opacity: 0 })} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.6 }}>
                    <motion.path d="M428 446V372A84 84 0 0 1 596 372V446" stroke="url(#shield-shackle)" strokeWidth="50" strokeLinecap="round" initial={from({ y: -62 })} animate={{ y: 0 }} transition={{ ...SNAP, delay: 1.2 }} />
                    <rect x="336" y="430" width="352" height="272" rx="60" fill="url(#shield-body)" />
                    <rect x="352" y="444" width="320" height="110" rx="48" fill="url(#shield-sheen)" />
                    <circle cx="512" cy="540" r="36" fill="#0b332f" />
                    <path d="M492 560L482 636Q480 650 494 650H530Q544 650 542 636L532 560Z" fill="#0b332f" />
                </motion.g>
            </svg>
            <i className="shield-out" data-start="down" aria-hidden="true" />
        </div>
    )
}
