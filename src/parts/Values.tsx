import { motion } from "motion/react"

const POP = { type: "spring", bounce: 0.35, visualDuration: 0.45, delay: 0.5 } as const
const view = { initial: "off", whileInView: "on", viewport: { once: true, amount: 0.8 } } as const

const Private = () => (
    <motion.svg viewBox="0 0 120 100" fill="none" aria-hidden="true" {...view}>
        <motion.path d="M38 60V32a22 22 0 0 1 44 0v28" stroke="var(--arc)" strokeWidth="9" variants={{ off: { y: -14 }, on: { y: 0 } }} transition={POP} />
        <rect x="24" y="44" width="72" height="54" rx="13" fill="var(--icon-violet)" />
    </motion.svg>
)
const Simple = () => (
    <motion.svg viewBox="0 0 120 100" fill="none" stroke="var(--icon-blue)" strokeLinecap="round" strokeWidth="13" aria-hidden="true" {...view}>
        <path d="M14 22H106" />
        <motion.path d="M14 54H106" variants={{ off: { pathLength: 1 }, on: { pathLength: 0.6 } }} transition={POP} />
        <motion.path d="M14 86H106" variants={{ off: { pathLength: 1 }, on: { pathLength: 0.25 } }} transition={{ ...POP, delay: 0.65 }} />
    </motion.svg>
)
const Open = () => (
    <motion.svg viewBox="0 0 120 100" fill="none" aria-hidden="true" {...view}>
        <rect x="8" y="10" width="104" height="80" rx="18" fill="var(--icon-violet)" />
        <motion.path d="M48 32l32 18-32 18z" fill="var(--icon-play)" stroke="var(--icon-play)" strokeWidth="6" strokeLinejoin="round" variants={{ off: { scale: 0 }, on: { scale: 1 } }} transition={POP} />
    </motion.svg>
)

/** The three company principles, shown on Home and About. */
export const VALUES = [
    { icon: Private, title: "Private first", text: "Your data belongs on your device." },
    { icon: Simple, title: "Simple to use", text: "Less to read, less to set up." },
    { icon: Open, title: "Built in the open", text: "We share the work on YouTube." },
]
