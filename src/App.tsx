import { motion, MotionConfig, stagger, useAnimate, useReducedMotion } from "motion/react"
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react"
import { NavContext, Link, clean } from "./nav"
import { ThemeButton } from "./theme"
import { StillProvider, useStill } from "./still"
import { MarkIcon } from "./parts/Mark"
import { Track } from "./Track"
import { GITHUB, YOUTUBE } from "./site"
import { Home } from "./pages/Home"
import { Bynox } from "./pages/Bynox"
import { About } from "./pages/About"
import { Contact } from "./pages/Contact"
import { Start } from "./pages/Start"
import { Privacy } from "./pages/Privacy"
import { Terms } from "./pages/Terms"

const PAGES: Record<string, { title: string; view: ComponentType }> = {
    "/": { title: "Compilage", view: Home },
    "/bynox": { title: "Bynox Ecosystem", view: Bynox },
    "/about": { title: "About Compilage", view: About },
    "/contact": { title: "Contact Compilage", view: Contact },
    "/start": { title: "Start a project with Compilage", view: Start },
    "/privacy": { title: "Privacy policy | Compilage", view: Privacy },
    "/terms": { title: "Terms and conditions | Compilage", view: Terms },
}
const NAV = [
    ["/bynox", "Bynox"],
    ["/about", "About"],
    ["/contact", "Contact"],
]
const pageAt = (p: string) => (PAGES[clean(p)] ? clean(p) : "/")

function Header({ path }: { path: string }) {
    const { paused, reduced, toggle } = useStill()
    const label = paused ? "Play motion" : "Pause motion"
    return (
        <header>
            <Link className="logo" to="/" aria-label="Compilage home">
                <MarkIcon />
                <span>Compilage</span>
            </Link>
            <nav aria-label="Main">
                {NAV.map(([to, name]) => (
                    <Link key={to} to={to} aria-current={path === to ? "page" : undefined}>
                        {name}
                        {path === to && <motion.i layoutId="nav" transition={{ type: "spring", bounce: 0.2, visualDuration: 0.4 }} />}
                    </Link>
                ))}
            </nav>
            <ThemeButton />
            {!reduced && (
                <button className="round" onClick={toggle} aria-label={label} title={label}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d={paused ? "M3 1l11 7-11 7z" : "M3 2h4v12H3zM9 2h4v12H9z"} />
                    </svg>
                </button>
            )}
        </header>
    )
}

const Footer = () => (
    <footer>
        <span>© 2026 Compilage, India</span>
        {NAV.map(([to, name]) => (
            <Link key={to} to={to}>
                {name}
            </Link>
        ))}
        <Link to="/start">Start a project</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
        <a href={YOUTUBE}>YouTube</a>
        <a href={GITHUB}>GitHub</a>
    </footer>
)

const SWEEP = [0.7, 0, 0.2, 1] as const

export function App() {
    const [path, setPath] = useState(() => pageAt(location.pathname))
    const [bands, animate] = useAnimate<HTMLDivElement>()
    const reduced = useReducedMotion()
    const run = useRef(0)
    const pending = useRef<number | null>(null)
    const main = useRef<HTMLElement>(null)

    const show = useCallback(
        async (to: string, top: number) => {
            const id = ++run.current
            const swap = () => {
                pending.current = top
                setPath(to)
            }
            if (reduced) return swap()
            const items = [...bands.current.children] as HTMLElement[]
            for (const el of items) el.style.transformOrigin = "0 50%"
            await animate(items, { scaleX: 1 }, { duration: 0.34, delay: stagger(0.05), ease: SWEEP })
            if (id !== run.current) return
            swap()
            await new Promise((r) => setTimeout(r, 60))
            if (id !== run.current) return
            for (const el of items) el.style.transformOrigin = "100% 50%"
            animate(items, { scaleX: 0 }, { duration: 0.42, delay: stagger(0.05), ease: SWEEP })
        },
        [animate, bands, reduced]
    )

    const go = useCallback(
        (to: string) => {
            if (to === pageAt(location.pathname)) return window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
            history.replaceState({ y: scrollY }, "")
            history.pushState({ y: 0 }, "", to)
            show(to, 0)
        },
        [reduced, show]
    )

    useEffect(() => {
        history.scrollRestoration = "manual"
        const saved = history.state?.y
        if (saved) requestAnimationFrame(() => scrollTo(0, saved))
        let t = 0
        const save = () => {
            clearTimeout(t)
            t = window.setTimeout(() => history.replaceState({ y: scrollY }, ""), 150)
        }
        const pop = (e: PopStateEvent) => {
            clearTimeout(t)
            show(pageAt(location.pathname), e.state?.y ?? 0)
        }
        addEventListener("scroll", save, { passive: true })
        addEventListener("popstate", pop)
        return () => {
            clearTimeout(t)
            removeEventListener("scroll", save)
            removeEventListener("popstate", pop)
        }
    }, [show])

    useLayoutEffect(() => {
        document.title = PAGES[path].title
        if (pending.current === null) return
        window.scrollTo(0, pending.current)
        pending.current = null
        main.current?.focus({ preventScroll: true })
    }, [path])

    const View = PAGES[path].view
    return (
        <MotionConfig reducedMotion="user">
            <StillProvider>
                <NavContext.Provider value={{ path, go }}>
                    <a className="skip" href="#main">
                        Skip to content
                    </a>
                    <Header path={path} />
                    <main id="main" ref={main} tabIndex={-1}>
                        <Track key={path}>
                            <View />
                        </Track>
                    </main>
                    <Footer />
                    <div className="bands" ref={bands} aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </div>
                </NavContext.Provider>
            </StillProvider>
        </MotionConfig>
    )
}
