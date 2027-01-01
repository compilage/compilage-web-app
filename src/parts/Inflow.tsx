import { useAnimationFrame, useInView } from "motion/react"
import { useEffect, useRef } from "react"
import { useStill } from "../still"

const COLORS = ["#8a6cf0", "#4c93f2", "#ea7f7f"]
const DOTS = Array.from({ length: 90 }, (_, i) => ({
    angle: Math.PI * (0.55 + Math.random() * 0.9),
    phase: Math.random(),
    speed: 1 / (5 + Math.random() * 6),
    size: 1.6 + Math.random() * 3.4,
    far: 1.5 + Math.random() * 0.9,
    bend: (Math.random() - 0.5) * 0.9,
    color: COLORS[i % 3],
}))

/** Loose dots drift in and are absorbed by the logo's outer arc. */
export function Inflow() {
    const ref = useRef<HTMLCanvasElement>(null)
    const inView = useInView(ref)
    const { still } = useStill()
    const time = useRef(20)
    const size = useRef({ w: 0, h: 0, narrow: false })

    const draw = () => {
        const cv = ref.current
        const g = cv?.getContext("2d")
        if (!cv || !g) return
        const { w, h, narrow } = size.current
        const dpr = Math.min(devicePixelRatio || 1, 2)
        if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
            cv.width = Math.round(w * dpr)
            cv.height = Math.round(h * dpr)
        }
        g.setTransform(dpr, 0, 0, dpr, 0, 0)
        g.clearRect(0, 0, w, h)
        const mark = w / 2
        const cx = w / 2 + mark * (266 / 464 - 0.5)
        const cy = h / 2
        const spread = narrow ? 0.4 : 1
        const r = mark * (236 / 464)
        for (let i = 0; i < DOTS.length; i++) {
            const p = DOTS[i]
            const q = (time.current * p.speed + p.phase) % 1
            const e = q * q
            const dist = r * (p.far + (1 - p.far) * e)
            const a = Math.PI + (p.angle - Math.PI + p.bend * (1 - e)) * spread
            g.globalAlpha = Math.min(1, q * 4, (1 - q) * 14)
            g.fillStyle = p.color
            g.beginPath()
            g.arc(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, p.size, 0, 7)
            g.fill()
        }
    }

    useAnimationFrame((_, delta) => {
        if (still || !inView) return
        time.current += Math.min(delta, 50) / 1000
        draw()
    })
    useEffect(() => {
        const cv = ref.current!
        const ro = new ResizeObserver(() => {
            size.current = { w: cv.clientWidth, h: cv.clientHeight, narrow: innerWidth <= 900 }
            draw()
        })
        ro.observe(cv)
        return () => ro.disconnect()
    }, [])

    return <canvas className="inflow" ref={ref} aria-hidden="true" />
}
