import "@fontsource-variable/funnel-display/index.css"
import "@fontsource-variable/funnel-sans/index.css"
import "./styles.css"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"
import { createRoot } from "react-dom/client"
import { App } from "./App"

createRoot(document.getElementById("root")!).render(
    <>
        <App />
        <Analytics />
        <SpeedInsights />
    </>
)
