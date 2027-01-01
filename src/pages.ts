import type { ComponentType } from "react"
import { Home } from "./pages/Home"
import { Bynox } from "./pages/Bynox"
import { About } from "./pages/About"
import { Contact } from "./pages/Contact"
import { Start } from "./pages/Start"
import { Privacy } from "./pages/Privacy"
import { Terms } from "./pages/Terms"

/** Every page. Each also needs its own HTML file, listed in vite.config.ts, and a line in public/llms.txt. */
export const PAGES: Record<string, { title: string; view: ComponentType }> = {
    "/": { title: "Compilage", view: Home },
    "/bynox": { title: "Bynox Ecosystem", view: Bynox },
    "/about": { title: "About Compilage", view: About },
    "/contact": { title: "Contact Compilage", view: Contact },
    "/start": { title: "Start a project with Compilage", view: Start },
    "/privacy": { title: "Privacy policy | Compilage", view: Privacy },
    "/terms": { title: "Terms and conditions | Compilage", view: Terms },
}
