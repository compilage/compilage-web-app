import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
    plugins: [react()],
    appType: "mpa",
    server: { allowedHosts: [".trycloudflare.com"] },
    preview: { allowedHosts: [".trycloudflare.com"] },
    build: {
        rollupOptions: {
            input: ["index.html", "bynox.html", "about.html", "contact.html", "start.html", "privacy.html", "terms.html"],
        },
    },
})
