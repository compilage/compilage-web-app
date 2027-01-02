import { motion } from "motion/react"
import { useContext } from "react"
import { useStill } from "../still"
import { Whole } from "../whole"
import { Autofill, Dashboard, Language, Theme } from "./AppScreens"

const SCREENS = [
    { name: "dashboard", view: Dashboard, title: "See your vault at a glance", alt: "Dashboard with vault health, passwords, cards, folders and favourites" },
    { name: "language", view: Language, title: "Speaks six languages", alt: "Language screen listing English, Hindi, Bhojpuri, Russian, Korean and Chinese" },
    { name: "autofill", view: Autofill, title: "Fills passwords in apps and websites", alt: "Autofill screen with the autofill service on and ready" },
    { name: "theme", view: Theme, title: "Light or dark", alt: "App theme screen with System, Light and Dark choices" },
]

/** Drawings of the real app screens with sample data. Each moves once, when it is in view. */
export function Screens() {
    const { still } = useStill()
    // The plain copies cannot hold a drawing, so they link to a picture of it.
    const whole = useContext(Whole)
    return (
        <div className="screens" role="region" aria-label="Bynox app screens" tabIndex={0}>
            {SCREENS.map(({ name, view: View, title, alt }, i) => (
                <motion.figure
                    key={title}
                    className="glass"
                    initial={{ opacity: 0, y: 48 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", bounce: 0.15, visualDuration: 0.5, delay: i * 0.08 }}
                >
                    {whole ? (
                        <img src={`/app-screens/${name}.webp`} alt={alt} loading="lazy" />
                    ) : (
                        // The key starts the phone again when motion is paused, so it shows its final state.
                        <motion.div key={String(still)} className="app-phone" role="img" aria-label={alt} {...(!still && { initial: "off", whileInView: "on", viewport: { once: true, amount: 0.5 } })}>
                            <View />
                        </motion.div>
                    )}
                    <figcaption>{title}</figcaption>
                </motion.figure>
            ))}
        </div>
    )
}
