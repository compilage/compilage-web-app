import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { plain } from "./plain"

export default defineConfig({
    plugins: [react(), plain()],
    appType: "mpa",
    server: { allowedHosts: [".trycloudflare.com"] },
    preview: { allowedHosts: [".trycloudflare.com"] },
    build: {
        rollupOptions: {
            input: ["index.html", "bynox.html", "about.html", "contact.html", "start.html", "privacy.html", "terms.html"],
        },
    },
})
