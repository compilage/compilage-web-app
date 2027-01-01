import { motion } from "motion/react"
import autofill from "../assets/bynox/autofill.webp"
import dashboard from "../assets/bynox/dashboard.webp"
import language from "../assets/bynox/language.webp"
import theme from "../assets/bynox/theme.webp"

const SCREENS = [
    { src: dashboard, title: "See your vault at a glance", alt: "Dashboard with vault health, passwords, cards, folders and favourites" },
    { src: language, title: "Speaks six languages", alt: "Language screen listing English, Hindi, Bhojpuri, Russian, Korean and Chinese" },
    { src: autofill, title: "Fills passwords in apps and websites", alt: "Autofill screen with the autofill service on and ready" },
    { src: theme, title: "Light or dark", alt: "App theme screen with System, Light and Dark choices" },
]

/** Mock-ups of the real app screens with sample data. Source: mockups/bynox-screens.html */
export const Screens = () => (
    <div className="screens" role="region" aria-label="Bynox app screens" tabIndex={0}>
        {SCREENS.map(({ src, title, alt }, i) => (
            <motion.figure
                key={title}
                className="glass"
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", bounce: 0.15, visualDuration: 0.5, delay: i * 0.08 }}
            >
                <img src={src} alt={alt} width="800" height="1760" loading="lazy" decoding="async" />
                <figcaption>{title}</figcaption>
            </motion.figure>
        ))}
    </div>
)
