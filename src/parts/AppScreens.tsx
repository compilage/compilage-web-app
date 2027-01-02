import { motion } from "motion/react"
import type { ReactNode } from "react"

// Four screens of Bynox Password Manager 3.0.0 with sample data. They were drawn for the Bynox website
// (bynox-ecosystem-web) from the real app, and follow this site's light or dark theme. Colours are in styles.css.
// Each part is drawn in its final state, so it is complete when nothing moves. "off" and "on" are set by Screens.tsx.

const EASE = [0.2, 0, 0, 1] as const
const KNOB = { type: "spring", bounce: 0.25, visualDuration: 0.4 } as const

const GLYPHS = {
    gear: <path d="M19.43 12.98c.04-.32.07-.64.07-.98 0-.34-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.09-.16-.26-.25-.44-.25-.06 0-.12.01-.17.03l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.06-.02-.12-.03-.18-.03-.17 0-.34.09-.43.25l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98 0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.09.16.26.25.44.25.06 0 .12-.01.17-.03l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.06.02.12.03.18.03.17 0 .34-.09.43-.25l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zm-1.98-1.71c.04.31.05.52.05.73 0 .21-.02.43-.05.73l-.14 1.13.89.7 1.08.84-.7 1.21-1.27-.51-1.04-.42-.9.68c-.43.32-.84.56-1.25.73l-1.06.43-.16 1.13-.2 1.35h-1.4l-.19-1.35-.16-1.13-1.06-.43c-.43-.18-.83-.41-1.23-.71l-.91-.7-1.06.43-1.27.51-.7-1.21 1.08-.84.89-.7-.14-1.13c-.03-.31-.05-.54-.05-.74s.02-.43.05-.73l.14-1.13-.89-.7-1.08-.84.7-1.21 1.27.51 1.04.42.9-.68c.43-.32.84-.56 1.25-.73l1.06-.43.16-1.13.2-1.35h1.39l.19 1.35.16 1.13 1.06.43c.43.18.83.41 1.23.71l.91.7 1.06-.43 1.27-.51.7 1.21-1.07.85-.89.7.14 1.13zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />,
    key: <g className="line"><circle cx="7" cy="12" r="4.3" strokeWidth="2.7" /><path d="M11 12h11M18.5 12v3.2M15.5 12v2.6" strokeWidth="2.7" /></g>,
    card: <><path className="line" strokeWidth="2" d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" /><path d="M3 8h18v4H3z" /></>,
    folder: <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />,
    heart: <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />,
    guard: <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />,
    home: <path d="M12 2.5L2.5 11H5v9.5h4.5V15a2.5 2.5 0 0 1 5 0v5.5H19V11h2.5z" />,
    find: <g className="line" strokeWidth="1.9"><circle cx="11" cy="11" r="8" /><path d="M17 17l5 5M11 6.5a4.5 4.5 0 0 1 4.5 4.5" /></g>,
    history: <path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6a7 7 0 1 1 2.06 4.94l-1.42 1.42A9 9 0 1 0 13 3zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />,
    add: <path d="M18 13h-5v5a1 1 0 0 1-2 0v-5H6a1 1 0 0 1 0-2h5V6a1 1 0 0 1 2 0v5h5a1 1 0 0 1 0 2z" />,
    back: <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />,
    save: <path fillRule="evenodd" d="M17 3H5a2 2 0 0 0-2 2v14c0 1.1.89 2 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm2 16H5V5h14v14zM12 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 6h9v4H6z" />,
    shield: <path className="line" strokeWidth="2" d="M12 2.5L4 5.5v6c0 4.8 3.3 8.8 8 10 4.7-1.2 8-5.2 8-10v-6z" />,
    touch: <path fillRule="evenodd" d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74a4.5 4.5 0 1 0-5 0zm9.84 4.63l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6a1.5 1.5 0 0 0-3 0v10.74l-3.43-.72c-.39-.08-.77.04-1.03.3l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.09-.65-.28-1.3-.89-1.58zM17.5 22h-6.3l-3.3-3.3 4.1.85V7.5h.02V15h1.6l4.5 2.23z" />,
    stars: <><path d="M2 15.5h20v2H2z" /><path className="line" strokeWidth="1.4" d="M4.5 7.5v5M2.3 8.75l4.4 2.5M6.7 8.75l-4.4 2.5M12 7.5v5M9.8 8.75l4.4 2.5M14.2 8.75l-4.4 2.5M19.5 7.5v5M17.3 8.75l4.4 2.5M21.7 8.75l-4.4 2.5" /></>,
}

/** An icon around the point x, y. The icons are drawn on 24 units. */
const Glyph = ({ name, x, y, size, tone = "brand" }: { name: keyof typeof GLYPHS; x: number; y: number; size: number; tone?: string }) => (
    <g className={`gl ${tone}`} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`}>
        {GLYPHS[name]}
    </g>
)

const StatusBar = () => (
    <g className="ink">
        <text className="slab" x="38" y="47" fontSize="23">
            9:41
        </text>
        <circle cx="320" cy="38" r="13" className="lens" />
        <path d="M489 47v-6h4v6zM496 47v-11h4v11zM503 47v-16h4v16zM510 47v-20h4v20zM525 34a19 19 0 0 1 26 0l-13 14z" />
        <rect x="562" y="29" width="32" height="18" rx="5" />
        <rect x="595.5" y="34" width="3" height="8" rx="1.5" />
    </g>
)

const Mist = ({ id, tone }: { id: string; tone: string }) => (
    <radialGradient id={id}>
        <stop offset="0" className={tone} />
        <stop offset="1" className={tone} stopOpacity="0" />
    </radialGradient>
)

const Svg = ({ children }: { children: ReactNode }) => (
    <svg className="app-screen" viewBox="0 0 640 1408" aria-hidden="true">
        {children}
    </svg>
)

/** A settings screen: the background and the bar at the top. */
const Settings = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
    <Svg>
        <defs>
            <Mist id={`${id}-a`} tone="mist-a" />
            <Mist id={`${id}-b`} tone="mist-b" />
        </defs>
        <rect width="640" height="1408" className="page" />
        <ellipse cx="330" cy="190" rx="560" ry="420" fill={`url(#${id}-a)`} />
        <ellipse cx="640" cy="900" rx="420" ry="520" fill={`url(#${id}-b)`} />
        <rect width="640" height="184" className="top" />
        <path d="M0 184H640" className="split" />
        <StatusBar />
        <circle cx="64" cy="128" r="35" className="tile" />
        <Glyph name="back" x={64} y={128} size={44} tone="ink" />
        <text className="serif" x="128" y="143" fontSize="42.5">
            {title}
        </text>
        {children}
    </Svg>
)

const TILES = [
    ["key", "24", "Passwords", 30, 530],
    ["card", "3", "Cards", 332, 530],
    ["folder", "6", "Folders", 30, 802],
    ["heart", "5", "Favourites", 332, 802],
] as const
const NAV = [
    ["home", "Home", 119],
    ["find", "Search", 265],
    ["history", "Activity", 411],
] as const

/** The vault health ring fills. */
export const Dashboard = () => (
    <Svg>
        <defs>
            <linearGradient id="app-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" className="g1" />
                <stop offset="1" className="g2" />
            </linearGradient>
            <Mist id="app-home-a" tone="mist-a" />
            <Mist id="app-home-b" tone="mist-b" />
        </defs>
        <rect width="640" height="1408" className="page" />
        <ellipse cx="60" cy="200" rx="480" ry="300" fill="url(#app-home-a)" />
        <ellipse cx="640" cy="560" rx="440" ry="520" fill="url(#app-home-b)" />
        <ellipse cx="0" cy="1330" rx="460" ry="420" fill="url(#app-home-a)" />

        <path d="M1 -2H639V147a56 56 0 0 1-56 56H57a56 56 0 0 1-56-56z" className="head" />
        <StatusBar />
        <text className="serif" x="36" y="151" fontSize="45">
            Good morning
        </text>
        <circle cx="569" cy="134" r="38" className="tile" />
        <Glyph name="gear" x={569} y={134} size={39} tone="ink" />

        <rect x="30" y="236" width="580" height="201" rx="56" className="frost" />
        <circle cx="131" cy="336" r="61" className="health-rest" />
        <motion.path
            d="M131 275a61 61 0 1 1-.01 0"
            className="health"
            pathLength="100"
            strokeDasharray="92 100"
            variants={{ off: { strokeDasharray: "0 100", opacity: 0 }, on: { strokeDasharray: "92 100", opacity: 1 } }}
            transition={{ duration: 1.3, delay: 0.3, ease: EASE, opacity: { duration: 0.1, delay: 0.3 } }}
        />
        <text className="serif mid" x="131" y="351" fontSize="42">
            92
        </text>
        <text className="serif" x="227" y="314" fontSize="32.5">
            Vault health
        </text>
        <text className="slab soft" x="227" y="350" fontSize="24.5">
            2 issues need
        </text>
        <text className="slab soft" x="227" y="383" fontSize="24.5">
            attention.
        </text>
        <path d="M550 327l10 10-10 10" className="chevron" />

        <text className="slab bold soft" x="36" y="493" fontSize="24">
            QUICK ACCESS
        </text>
        {TILES.map(([icon, count, label, x, y]) => (
            <g key={label}>
                <rect x={x} y={y} width="278" height="246" rx="44" className="frost" />
                <rect x={x + 27} y={y + 28} width="77" height="77" rx="26" className="tile" />
                <Glyph name={icon} x={x + 65.5} y={y + 66} size={39} />
                <text className="serif" x={x + 27} y={y + 170} fontSize="44.5">
                    {count}
                </text>
                <text className="slab soft" x={x + 27} y={y + 212} fontSize="28.5">
                    {label}
                </text>
            </g>
        ))}

        <text className="slab bold soft" x="36" y="1105" fontSize="24">
            SECURITY
        </text>
        <rect x="30" y="1142" width="580" height="300" rx="48" className="frost" />
        <rect x="57" y="1176" width="77" height="77" rx="26" className="tile" />
        <Glyph name="guard" x={95.5} y={1214.5} size={38} />
        <text className="serif" x="156" y="1226" fontSize="33">
            Security Center
        </text>
        <path d="M557 1204l10 10-10 10" className="chevron" />

        <rect x="37" y="1271" width="566" height="117" rx="58" className="nav-shade" />
        <rect x="37" y="1267" width="566" height="117" rx="58" className="nav-bar" />
        <rect x="46" y="1276" width="146" height="99" rx="49" className="nav-on" />
        {NAV.map(([icon, label, x], i) => (
            <g key={label}>
                <Glyph name={icon} x={x} y={1309} size={38} tone={i ? "quiet" : "brand"} />
                <text className={`slab mid ${i ? "medium soft" : "bold brand"}`} x={x} y="1356" fontSize="23">
                    {label}
                </text>
            </g>
        ))}
        <circle cx="544" cy="1326" r="50" className="fab" />
        <Glyph name="add" x={544} y={1326} size={46} tone="white" />
    </Svg>
)

const LANGUAGES = [
    ["English", "English (United Kingdom)"],
    ["English (US)", "English (United States)"],
    ["हिन्दी", "Hindi"],
    ["भोजपुरी", "Bhojpuri"],
    ["Русский", "Russian (Russia)"],
    ["한국어", "Korean (South Korea)"],
    ["简体中文", "Chinese (China)"],
]
const STEPS = LANGUAGES.length + 1

/** The choice visits each language once, then returns to the system default. */
function Radio({ y, i }: { y: number; i: number }) {
    const from = i / STEPS
    const to = (i + 1) / STEPS
    const pass = i ? { opacity: [0, 0, 1, 1, 0, 0], transition: { duration: 5, delay: 0.5, times: [0, from, from, to, to, 1] } } : { opacity: [1, 1, 0, 0, 1], transition: { duration: 5, delay: 0.5, times: [0, to, to, 1, 1] } }
    return (
        <>
            <circle cx="566" cy={y} r="13.5" className="radio" />
            <motion.g className="radio-on" opacity={i ? 0 : 1} variants={{ off: { opacity: i ? 0 : 1 }, on: pass }}>
                <circle cx="566" cy={y} r="13.5" />
                <circle cx="566" cy={y} r="7.5" className="radio-dot" />
            </motion.g>
        </>
    )
}

export const Language = () => (
    <Settings id="app-lang" title="Language">
        <text className="serif soft" x="36" y="223" fontSize="29">
            Choose a language
        </text>
        <rect x="30" y="247" width="580" height="1006" rx="44" className="sheet" />
        <text className="serif" x="57" y="298" fontSize="32.5">
            System default
        </text>
        <text className="slab soft" x="57" y="341" fontSize="28.5">
            Follows your phone’s
        </text>
        <text className="slab soft" x="57" y="382" fontSize="28.5">
            language
        </text>
        <rect x="424" y="310" width="102" height="37" rx="13" className="tag-box" />
        <text className="slab medium brand mid" x="475" y="337" fontSize="23.5">
            In use
        </text>
        <Radio y={328} i={0} />
        {LANGUAGES.map(([name, english], i) => {
            const y = 411 + i * 120
            return (
                <g key={english}>
                    <path d={`M57 ${y}H583`} className="split" />
                    <text className="serif" x="57" y={y + 51} fontSize="32.5">
                        {name}
                    </text>
                    <text className="slab soft" x="57" y={y + 93} fontSize="28.5">
                        {english}
                    </text>
                    <Radio y={y + 61} i={i + 1} />
                </g>
            )
        })}
        <rect x="28" y="1283" width="584" height="92" rx="46" className="solid waiting" />
        <motion.rect
            x="28"
            y="1283"
            width="584"
            height="92"
            rx="46"
            className="solid"
            opacity={0}
            variants={{ off: { opacity: 0 }, on: { opacity: [0, 0, 1, 1, 0], transition: { duration: 5, delay: 0.5, times: [0, 1 / STEPS, 1.2 / STEPS, 0.97, 1] } } }}
        />
        <text className="slab bold on-solid mid" x="320" y="1338.5" fontSize="27.5">
            Apply
        </text>
    </Settings>
)

/** A switch that turns on. */
function Switch({ x, y, i, checked }: { x: number; y: number; i: number; checked?: boolean }) {
    const delay = 0.5 + i * 0.25
    return (
        <>
            <rect x={x + 1.5} y={y + 1.5} width="89" height="54" rx="27" className="switch-rest" />
            <motion.rect x={x} y={y} width="92" height="57" rx="28.5" className="solid" variants={{ off: { opacity: 0 }, on: { opacity: 1 } }} transition={{ duration: 0.25, delay }} />
            <motion.g className="knob" variants={{ off: { x: -36 }, on: { x: 0 } }} transition={{ ...KNOB, delay }}>
                <circle cx={x + 64} cy={y + 28.5} r="21.5" />
                {checked && <path d={`M${x + 55} ${y + 29}l6 6 12-13`} />}
            </motion.g>
        </>
    )
}

const OPTIONS = [
    { icon: "save", title: "Offer Save", lines: ["Ask to save new", "sign-in"], y: 727, on: true },
    { icon: "shield", title: "Fill Protection", lines: ["Fill only from an", "unlocked vault"], y: 895, on: true },
    { icon: "touch", title: "Fill Assist", lines: ["Allow extra help", "when filling sign-in", "forms"], y: 1063, on: false },
] as const

/** The switches that are on turn on one after the other. The app's last row is left out, as it would be cut off. */
export const Autofill = () => (
    <Settings id="app-fill" title="Autofill">
        <rect x="30" y="202" width="580" height="429" rx="44" className="sheet" />
        <rect x="57" y="254" width="77" height="77" rx="26" className="tile" />
        <Glyph name="stars" x={96} y={291} size={47} />
        <text className="serif" x="156" y="260" fontSize="32.5">
            Autofill service
        </text>
        <text className="slab soft" x="156" y="306" fontSize="28.5">
            Fill your saved passwords in
        </text>
        <text className="slab soft" x="156" y="347" fontSize="28.5">
            apps and websites.
        </text>
        <rect x="57" y="377" width="526" height="113" rx="28" className="inset" />
        <text className="slab medium soft" x="78" y="422" fontSize="23.5">
            Status
        </text>
        <text className="slab bold good" x="78" y="463" fontSize="27">
            On and ready
        </text>
        <Switch x={470} y={405} i={0} checked />
        <rect x="58" y="513" width="524" height="90" rx="45" className="outline" />
        <text className="slab medium brand mid" x="320" y="569" fontSize="28">
            Open system settings
        </text>

        <text className="serif soft" x="36" y="703" fontSize="29">
            Additional options
        </text>
        <rect x="30" y="727" width="580" height="544" rx="44" className="sheet" />
        {OPTIONS.map(({ icon, title, lines, y, on }, i) => {
            const middle = y + 1 + lines.length * 21
            return (
                <g key={title}>
                    {i > 0 && <path d={`M156 ${y - 2}H609`} className="split" />}
                    <rect x="57" y={middle} width="77" height="77" rx="26" className={on ? "tile" : "tile gold"} />
                    <Glyph name={icon} x={96} y={middle + 38} size={45} />
                    <text className="serif" x="156" y={y + 52} fontSize="32.5">
                        {title}
                    </text>
                    {lines.map((line, n) => (
                        <text key={line} className="slab soft" x="156" y={y + 94 + n * 41.5} fontSize="28.5">
                            {line}
                        </text>
                    ))}
                    {on ? (
                        <Switch x={491} y={middle + 10} i={i + 1} />
                    ) : (
                        <>
                            <rect x="492.5" y={middle + 11} width="89" height="54" rx="27" className="switch-rest" />
                            <circle cx="519" cy={middle + 38} r="14" className="knob-off" />
                        </>
                    )}
                </g>
            )
        })}
    </Settings>
)

/** The small phone on the theme sheet, in the app's light or dark colours. */
const Small = ({ tone }: { tone: "day" | "night" }) => (
    <g className={tone}>
        <rect x="192" y="561" width="256" height="510" rx="50" className="s-page" />
        {tone === "day" ? <rect x="218" y="612" width="102" height="15" rx="7.5" className="s-text" /> : <circle cx="405" cy="620" r="18.5" className="s-card" />}
        <rect x="218" y="663" width="204" height="102" rx="13" className="s-hero" />
        <rect x="235" y="688" width="76" height="12" rx="6" fill="#b9c4cb" />
        <rect x="235" y="722" width="119" height="21" rx="8" fill="#647d87" />
        {[791, 867, 944].map((y) => (
            <g key={y}>
                <rect x="218" y={y} width="204" height="59" rx="13" className="s-card" />
                <rect x="235" y={y + 12} width="34" height="34" rx="8" fill="#187c80" />
                <rect x="286" y={y + 15} width="85" height="11" rx="5.5" className="s-text" />
                <rect x="286" y={y + 34} width="51" height="9" rx="4.5" fill="#88959a" />
            </g>
        ))}
    </g>
)

/** The dark half slides over the light one. */
export const Theme = () => (
    <Svg>
        <defs>
            <clipPath id="app-half">
                <motion.path d="M356 555H460V1080H284z" variants={{ off: { x: 176 }, on: { x: 0 } }} transition={{ duration: 0.9, delay: 0.5, ease: EASE }} />
            </clipPath>
            <filter id="app-blur" x="-20%" y="-50%" width="140%" height="200%">
                <feGaussianBlur stdDeviation="17" />
            </filter>
        </defs>
        <rect width="640" height="1408" className="inset" />
        <g filter="url(#app-blur)">
            <rect x="36" y="215" width="570" height="330" rx="40" className="far" />
            <g className="far-text">
                <rect x="130" y="112" width="160" height="36" rx="18" />
                <rect x="80" y="316" width="290" height="32" rx="16" />
                <rect x="480" y="292" width="74" height="36" rx="18" />
                <rect x="80" y="262" width="200" height="22" rx="11" />
            </g>
        </g>
        <StatusBar />
        <path d="M0 1408V476a56 56 0 0 1 56-56H584a56 56 0 0 1 56 56V1408z" className="sheet-fill" />
        <rect x="292" y="441" width="56" height="7" rx="3.5" className="knob-off" />
        <text className="serif" x="36" y="510" fontSize="42">
            App theme
        </text>
        <rect x="183" y="551" width="274" height="530" rx="62" className="small-frame" />
        <Small tone="day" />
        <g clipPath="url(#app-half)">
            <Small tone="night" />
        </g>
        <rect x="36" y="1132" width="568" height="91" rx="45" className="tile" />
        <rect x="43" y="1139" width="179" height="77" rx="38" className="picked" />
        <path d="M77 1164.500l4 4h5.500v5.500l4 4-4 4v5.500h-5.500l-4 4-4-4h-5.500v-5.500l-4-4 4-4v-5.500h5.500z" className="brand line" strokeWidth="2.6" strokeLinejoin="round" />
        <text className="slab bold brand mid" x="77" y="1184" fontSize="15">
            A
        </text>
        <text className="slab medium" x="100" y="1188" fontSize="28">
            System
        </text>
        <g className="quiet line" strokeWidth="2.6" strokeLinecap="round">
            <circle cx="280" cy="1178" r="6.5" />
            <path d="M280 1165v2M280 1189v2M267 1178h2M291 1178h2M270.800 1168.800l1.400 1.400M287.800 1185.800l1.400 1.400M270.800 1187.200l1.400-1.400M287.800 1170.200l1.400-1.400" />
            <path d="M481 1181a11.500 11.500 0 1 1-12-14.500 9.500 9.500 0 0 0 12 14.500z" />
        </g>
        <text className="slab medium soft" x="303" y="1188" fontSize="28">
            Light
        </text>
        <text className="slab medium soft" x="493" y="1188" fontSize="28">
            Dark
        </text>
        <rect x="36" y="1252" width="568" height="92" rx="46" className="solid" />
        <text className="slab bold on-solid mid" x="320" y="1308" fontSize="27.5">
            Apply
        </text>
    </Svg>
)
