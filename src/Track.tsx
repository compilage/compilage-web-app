import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { buildRoute, drawn, type Lane, type Piece, type Plan } from "./route"

type Stop = { y: number; tone: string }
type Geometry = { lanes: Lane[]; stops: Stop[]; w: number; h: number; vh: number; room: number }

function measure(root: HTMLElement): Geometry | null {
    const o = root.getBoundingClientRect()
    const css = getComputedStyle(root)
    const px = (name: string) => parseFloat(css.getPropertyValue(name))
    const all = (q: string) =>
        [...root.querySelectorAll<HTMLElement | SVGElement>(q)].filter((e) => e.getClientRects().length > 0)
    const box = (e: Element) => {
        const b = e.getBoundingClientRect()
        return { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height }
    }

    const startEl = all("[data-start]")[0]
    if (!startEl) return null
    const s = box(startEl)
    const kind = startEl.dataset.start
    let start = { x: s.x, y: s.y }
    let fan: Plan["fan"]
    if (kind === "mark") {
        const k = s.w / 464
        const cy = s.y + 266 * k
        fan = [452, 512, 572].map((y) => ({ x: s.x + 380 * k, y: s.y + (y - 246) * k }))
        start = { x: fan[0].x + Math.max(70, 150 * k), y: cy }
    }

    const point = (e: Element) => {
        const b = box(e)
        return { x: b.x, y: b.y }
    }
    const ends = all("[data-end]").map(point)
    const level = all("[data-level]")[0]
    const stop = all("[data-stop]")[0]
    const end: Plan["end"] =
        ends.length === 3
            ? level
                ? { kind: "cols", level: point(level).y, at: ends }
                : { kind: "rows", at: ends }
            : { kind: "stop", y: stop ? point(stop).y : o.height }

    const lanes = buildRoute({
        start,
        fan,
        heading: kind === "down" ? "down" : "right",
        ways: all("[data-way]").map((e) => ({ ...point(e), r: parseFloat(getComputedStyle(e).getPropertyValue("--r")) || undefined })),
        end,
        gap: px("--lane-gap"),
        bend: px("--bend"),
    })

    const stops: Stop[] = []
    for (const e of all("[data-tone]")) {
        const b = box(e)
        const tone = e.dataset.tone!
        stops.push({ y: b.y, tone }, { y: b.y + b.h, tone })
    }
    // Kept here because reading page sizes on every scroll frame forces a layout.
    const vh = window.innerHeight
    return { lanes, stops, w: o.width, h: o.height, vh, room: document.documentElement.scrollHeight - vh }
}

/** Lanes are drawn in pieces so that scrolling repaints one short piece, not the whole page height. */
function Stroke({ piece, lane, stroke }: { piece: Piece; lane: MotionValue<number>; stroke: string }) {
    const range = useRef(piece)
    range.current = piece
    const drawnShare = useTransform(() => {
        const { from, to } = range.current
        return Math.min(1, Math.max(0, (lane.get() - from) / (to - from)))
    })
    // A round cap would show as a dot on a piece that has not started.
    const opacity = useTransform(drawnShare, (v) => (v > 0 ? 1 : 0))
    // Set by hand: Motion's own pathLength starts the next dash exactly at the end of the
    // piece, where its round cap shows as a stray dot. The long gap keeps it out of sight.
    const strokeDasharray = useTransform(drawnShare, (v) => `${v} 2`)
    return <motion.path d={piece.d} pathLength={1} stroke={stroke} style={{ strokeDasharray, opacity }} />
}

export function Track({ children }: { children: ReactNode }) {
    const root = useRef<HTMLDivElement>(null)
    const [geo, setGeo] = useState<Geometry | null>(null)
    const geoRef = useRef<Geometry | null>(null)
    const reduced = useReducedMotion()
    const { scrollY } = useScroll()
    const eased = useSpring(scrollY, { stiffness: 170, damping: 34 })
    const intro = useMotionValue(0)
    const a = useMotionValue(0)
    const b = useMotionValue(0)
    const c = useMotionValue(0)

    const update = useCallback(() => {
        const g = geoRef.current
        if (!g) return
        const { vh, room } = g
        const top = eased.get()
        const progress = room > 0 ? Math.min(1, Math.max(0, top / room)) : 1
        const y = top + vh * (0.68 + 0.32 * progress)
        const k = intro.get()
        a.set(reduced ? 1 : drawn(g.lanes[0], y) * k)
        b.set(reduced ? 1 : drawn(g.lanes[1], y) * k)
        c.set(reduced ? 1 : drawn(g.lanes[2], y) * k)
    }, [a, b, c, eased, intro, reduced])

    useMotionValueEvent(eased, "change", update)
    useMotionValueEvent(intro, "change", update)

    useLayoutEffect(() => {
        const el = root.current!
        let raf = 0
        const run = () => {
            raf = 0
            const next = measure(el)
            geoRef.current = next
            setGeo(next)
            update()
        }
        run()
        const queue = () => {
            if (!raf) raf = requestAnimationFrame(run)
        }
        const ro = new ResizeObserver(queue)
        ro.observe(el)
        addEventListener("resize", queue)
        document.fonts?.ready.then(queue)
        return () => {
            removeEventListener("resize", queue)
            ro.disconnect()
            cancelAnimationFrame(raf)
        }
    }, [update])

    useEffect(() => {
        const controls = animate(intro, 1, { duration: 1.5, delay: 0.35, ease: [0.6, 0, 0.15, 1] })
        return () => controls.stop()
    }, [intro])

    return (
        <div className="track" ref={root}>
            {geo && (
                <svg className="lanes" width={geo.w} height={geo.h} aria-hidden="true">
                    <defs>
                        {[0, 1].map((i) => (
                            <linearGradient key={i} id={`lane${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={geo.h}>
                                {geo.stops.map((s, j) => (
                                    <stop key={j} offset={s.y / geo.h} style={{ stopColor: `var(--lane-${s.tone}-${i})` }} />
                                ))}
                            </linearGradient>
                        ))}
                    </defs>
                    {[a, b, c].map((v, i) =>
                        geo.lanes[i].pieces.map((piece, j) => <Stroke key={piece.d} piece={piece} lane={v} stroke={`url(#lane${i === 1 ? 1 : 0})`} />)
                    )}
                </svg>
            )}
            {children}
        </div>
    )
}

/** Zero-size marker: the track drops to this height, then runs across to this x. */
export const Way = ({ className }: { className: string }) => (
    <i className={`way ${className}`} data-way="" aria-hidden="true" />
)
