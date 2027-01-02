// Makes a plain copy of every page from its real text, for AI agents and anything else that does not
// run JavaScript: a Markdown file (/bynox.md) and a <noscript> block inside the page's HTML.
import { existsSync } from "node:fs"
import react from "@vitejs/plugin-react"
import { createServer, type Plugin } from "vite"

const SITE = "https://www.compilage.com"

type Node = { tag: string; attrs: Record<string, string>; kids: (Node | string)[] }
type Block = { kind: "h1" | "h2" | "h3" | "p" | "li" | "img"; kids: (Node | string)[]; src?: string; alt?: string }
type Page = { path: string; blocks: Block[] }

const VOID = ["img", "input", "br"]
const SKIP = ["svg", "textarea", "input"]
const BLOCKS = ["h1", "h2", "h3", "p", "li", "img", "ul", "div"]

const decode = (s: string) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&")
const encode = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

function parse(markup: string): Node {
    const root: Node = { tag: "root", attrs: {}, kids: [] }
    const stack = [root]
    for (const [, close, tag, attrs, text] of markup.matchAll(/<(\/?)([a-zA-Z0-9]+)((?:[^">]|"[^"]*")*)>|([^<]+)/g)) {
        const top = stack[stack.length - 1]
        if (text !== undefined) top.kids.push(decode(text))
        else if (close) stack.pop()
        else {
            const node: Node = { tag, attrs: {}, kids: [] }
            for (const [, name, value] of attrs.matchAll(/([\w-]+)="([^"]*)"/g)) node.attrs[name] = decode(value)
            top.kids.push(node)
            if (!VOID.includes(tag)) stack.push(node)
        }
    }
    if (stack.length !== 1) throw new Error("plain.ts could not read a page's markup")
    return root
}

const hidden = (n: Node) => SKIP.includes(n.tag) || n.attrs["aria-hidden"] === "true"
const holdsBlocks = (n: Node): boolean => n.kids.some((k) => typeof k !== "string" && !hidden(k) && (BLOCKS.includes(k.tag) || holdsBlocks(k)))
const text = (n: Node | string): string => (typeof n === "string" ? n : hidden(n) ? "" : n.kids.map(text).join(""))

function collect(n: Node, out: Block[]) {
    for (const k of n.kids) {
        if (typeof k === "string") {
            if (k.trim()) out.push({ kind: "p", kids: [k] })
            continue
        }
        if (hidden(k)) continue
        const { tag, attrs, kids } = k
        if (tag === "img") out.push({ kind: "img", kids: [], src: attrs.src, alt: attrs.alt })
        else if (tag === "h1" || tag === "h2" || tag === "h3" || tag === "p" || tag === "li") out.push({ kind: tag, kids })
        else if (tag === "figcaption" || tag === "legend" || (tag === "span" && !holdsBlocks(k))) out.push({ kind: "p", kids })
        else if (tag === "label") out.push({ kind: kids.some((c) => typeof c !== "string" && c.tag === "input") ? "li" : "p", kids })
        else if (tag === "a" && !holdsBlocks(k)) {
            if (!attrs.href.startsWith("#")) out.push({ kind: "li", kids: [k] })
        } else if (tag === "a") {
            const from = out.length
            collect(k, out)
            const name = out.slice(from).find((b) => b.kind === "h3")
            if (name) out.push({ kind: "li", kids: [{ tag: "a", attrs, kids: ["More about ", ...name.kids] }] })
        } else if (tag !== "button") collect(k, out)
    }
}

/** Writes the text inside a block. `link` decides how a link looks. */
function inline(kids: Block["kids"], link: (href: string, name: string) => string, plain = (s: string) => s): string {
    return kids
        .map((k) => {
            if (typeof k === "string") return plain(k)
            if (hidden(k)) return ""
            if (k.tag === "a" && !k.attrs.href.startsWith("#")) return link(k.attrs.href, plain(text(k).trim()))
            return inline(k.kids, link, plain)
        })
        .join("")
        .replace(/\s+/g, " ")
}

/** "Password Manager <span>Live</span>" is laid out as two lines. As text it needs a colon. */
function colons(n: Node) {
    n.kids.forEach((k, i) => {
        if (typeof k === "string") return
        const before = n.kids[i - 1]
        if (k.tag === "span" && typeof before === "string" && before.trim()) {
            n.kids[i - 1] = before.trimEnd()
            k.kids.unshift(": ")
        }
        colons(k)
    })
}

const full = (href: string) => (href.startsWith("/") ? SITE + href : href)
const file = (path: string) => (path === "/" ? "index" : path.slice(1))

function markdown({ path, blocks }: Page, image: (src: string) => string): string {
    const mark = { h1: "# ", h2: "## ", h3: "### ", p: "", li: "- ", img: "" }
    let out = ""
    blocks.forEach((b, i) => {
        const body = b.kind === "img" ? `![${b.alt}](${SITE}${image(b.src!)})` : inline(b.kids, (href, name) => `[${name}](${full(href)})`).trim()
        out += (i ? (b.kind === "li" && blocks[i - 1].kind === "li" ? "\n" : "\n\n") : "") + mark[b.kind] + body
        if (b.kind === "h1") out += `\n\nPage: ${SITE}${path}`
    })
    return out + "\n"
}

function html({ blocks }: Page, image: (src: string) => string, paths: [string, string][]): string {
    let out = ""
    blocks.forEach((b, i) => {
        if (b.kind === "li" && blocks[i - 1]?.kind !== "li") out += "<ul>"
        out +=
            b.kind === "img"
                ? `<img src="${image(b.src!)}" alt="${encode(b.alt!)}" width="200">`
                : `<${b.kind}>${inline(b.kids, (href, name) => `<a href="${encode(href)}">${name}</a>`, encode).trim()}</${b.kind}>`
        if (b.kind === "li" && blocks[i + 1]?.kind !== "li") out += "</ul>"
        out += "\n"
    })
    const links = paths.map(([path, name]) => `<a href="${path}">${encode(name)}</a>`).join("\n")
    return `<noscript>\n<div class="plain">\n<nav aria-label="Main">\n${links}\n</nav>\n${out}</div>\n</noscript>`
}

async function read(): Promise<Page[]> {
    const server = await createServer({
        configFile: false,
        plugins: [react()],
        appType: "custom",
        logLevel: "error",
        server: { middlewareMode: true, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true },
    })
    try {
        const { render } = (await server.ssrLoadModule("/src/plain.tsx")) as typeof import("./src/plain")
        return render().map(({ path, markup }) => {
            const root = parse(markup)
            colons(root)
            const blocks: Block[] = []
            collect(root, blocks)
            return { path, blocks }
        })
    } finally {
        await server.close()
    }
}

export function plain(): Plugin {
    let pages: Page[] = []
    type Bundle = Record<string, { type: string; originalFileNames?: string[] }>
    const images = (bundle: Bundle) => (src: string) => {
        if (existsSync(`public${src}`)) return src
        const found = Object.entries(bundle).find(([, f]) => f.originalFileNames?.some((n) => src.endsWith(n)))
        if (!found) throw new Error(`plain.ts could not find the built file for ${src}`)
        return `/${found[0]}`
    }
    return {
        name: "plain-pages",
        apply: "build",
        async buildStart() {
            pages = await read()
        },
        transformIndexHtml: {
            order: "post",
            handler(page, { path, bundle }) {
                const name = path.replace(/^\/|\.html$/g, "")
                const at = pages.find((p) => file(p.path) === name)
                if (!at) throw new Error(`${path} is not in src/pages.ts`)
                const nav = pages.map((p): [string, string] => [p.path, p.path === "/" ? "Home" : p.path[1].toUpperCase() + p.path.slice(2)])
                return page
                    .replace("</head>", () => `<link rel="alternate" type="text/markdown" href="/${name}.md">\n</head>`)
                    .replace('<div id="root"></div>', () => `<div id="root"></div>\n${html(at, images(bundle as Bundle), nav)}`)
            },
        },
        generateBundle(_, bundle) {
            for (const page of pages) this.emitFile({ type: "asset", fileName: `${file(page.path)}.md`, source: markdown(page, images(bundle as Bundle)) })
        },
    }
}
