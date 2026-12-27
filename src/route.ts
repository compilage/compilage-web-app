// Turns waypoints into three parallel lanes with concentric bends.
export type Point = { x: number; y: number }
/** One straight or bend, and the share of the lane where it starts and ends */
export type Piece = { d: string; from: number; to: number }
export type Lane = { pieces: Piece[]; at: number[]; frac: number[] }

type Seg = { from: Point; to: Point; offset: number }
type Corner = Point & { r?: number }

export type Plan = {
    start: Point
    heading: "right" | "down"
    /** Where each lane leaves the logo, before the lanes close up */
    fan?: Point[]
    ways: Corner[]
    end:
        | { kind: "rows"; at: Point[] }
        | { kind: "cols"; level: number; at: Point[] }
        | { kind: "stop"; y: number }
    gap: number
    bend: number
}

const dir = (s: Seg) => ({
    x: Math.sign(Math.round(s.to.x - s.from.x)),
    y: Math.sign(Math.round(s.to.y - s.from.y)),
})

const n = (v: number) => Math.round(v * 10) / 10

function segments(plan: Plan, lane: number): { segs: Seg[]; radii: Map<Seg, number> } {
    const offset = (lane - 1) * plan.gap
    const segs: Seg[] = []
    const radii = new Map<Seg, number>()
    let cur = plan.start
    const go = (x: number, y: number, off: number, r?: number) => {
        const to = { x, y }
        if (Math.abs(x - cur.x) + Math.abs(y - cur.y) < 2) return
        const seg = { from: cur, to, offset: off }
        const last = segs[segs.length - 1]
        const a = last && dir(last)
        const b = dir(seg)
        if (last && a.x === b.x && a.y === b.y && last.offset === off) last.to = to
        else segs.push(seg)
        if (r) radii.set(segs[segs.length - 1], r)
        cur = to
    }

    plan.ways.forEach((w, i) => {
        if (i === 0 && plan.heading === "right") return go(w.x, cur.y, offset, w.r)
        go(cur.x, w.y, offset, w.r)
        go(w.x, w.y, offset, w.r)
    })

    const { end } = plan
    if (end.kind === "stop") go(cur.x, end.y, offset)
    else if (end.kind === "rows") {
        const e = end.at[lane]
        go(cur.x, e.y, offset)
        go(e.x, e.y, 0)
    } else {
        const e = end.at[2 - lane]
        go(cur.x, end.level, offset)
        go(e.x, end.level, offset)
        go(e.x, e.y, 0)
    }
    return { segs, radii }
}

function buildLane(plan: Plan, lane: number): Lane {
    const { segs, radii } = segments(plan, lane)
    const shift = (p: Point, s: Seg) => {
        const v = dir(s)
        return { x: p.x - v.y * s.offset, y: p.y + v.x * s.offset }
    }

    const pts: Point[] = [shift(segs[0].from, segs[0])]
    for (let i = 1; i < segs.length; i++) {
        const a = shift(segs[i].from, segs[i - 1])
        const b = shift(segs[i].from, segs[i])
        pts.push(dir(segs[i]).x ? { x: a.x, y: b.y } : { x: b.x, y: a.y })
    }
    const tail = segs[segs.length - 1]
    pts.push(shift(tail.to, tail))

    const len = (i: number) => Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y)

    const parts: { d: string; len: number }[] = []
    let pen: Point = pts[0]
    const line = (to: Point) => {
        parts.push({ d: `M${n(pen.x)} ${n(pen.y)}L${n(to.x)} ${n(to.y)}`, len: Math.hypot(to.x - pen.x, to.y - pen.y) })
        pen = to
    }
    let lead = 0
    if (plan.fan) {
        const f = plan.fan[lane]
        const mid = (f.x + pts[0].x) / 2
        lead = Math.hypot(pts[0].x - f.x, pts[0].y - f.y)
        parts.push({ d: `M${n(f.x)} ${n(f.y)}C${n(mid)} ${n(f.y)} ${n(mid)} ${n(pts[0].y)} ${n(pts[0].x)} ${n(pts[0].y)}`, len: lead })
    }

    for (let i = 1; i < pts.length - 1; i++) {
        const a = dir(segs[i - 1])
        const b = dir(segs[i])
        const clockwise = a.x * b.y - a.y * b.x > 0
        const base = radii.get(segs[i - 1]) ?? radii.get(segs[i]) ?? plan.bend
        const off = segs[i - 1].offset || segs[i].offset
        const r = Math.max(2, Math.min(base + (clockwise ? -off : off), len(i - 1) / 2, len(i) / 2))
        const p = pts[i]
        line({ x: p.x - a.x * r, y: p.y - a.y * r })
        const out = { x: p.x + b.x * r, y: p.y + b.y * r }
        parts.push({ d: `M${n(pen.x)} ${n(pen.y)}A${n(r)} ${n(r)} 0 0 ${clockwise ? 1 : 0} ${n(out.x)} ${n(out.y)}`, len: (r * Math.PI) / 2 })
        pen = out
    }
    const last = pts[pts.length - 1]
    line(last)
    const whole = parts.reduce((sum, p) => sum + p.len, 0)
    let gone = 0
    const pieces = parts
        .filter((p) => p.len > 0.5)
        .map((p) => ({ d: p.d, from: gone / whole, to: (gone += p.len) / whole }))

    // Page height -> share of the lane drawn. Sideways runs get a short
    // stretch of scroll of their own so they sweep across instead of jumping.
    let total = lead
    for (let i = 0; i < pts.length - 1; i++) total += len(i)
    const at: number[] = []
    const frac: number[] = []
    let run = lead
    for (let i = 0; i < pts.length - 1; i++) {
        const l = len(i)
        if (dir(segs[i]).x) {
            const before = i ? Math.min(130, len(i - 1) / 2) : 0
            const after = i < pts.length - 2 ? Math.min(130, len(i + 1) / 2) : 0
            at.push(pts[i].y - before, pts[i].y + Math.max(after, 1))
            frac.push((run - before) / total, (run + l + after) / total)
        } else {
            if (!i) {
                at.push(pts[0].y)
                frac.push(run / total)
            }
            if (i === pts.length - 2) {
                at.push(last.y)
                frac.push(1)
            }
        }
        run += l
    }
    return { pieces, at, frac }
}

export const buildRoute = (plan: Plan): Lane[] => [0, 1, 2].map((i) => buildLane(plan, i))

export function drawn(lane: Lane, y: number) {
    const { at, frac } = lane
    if (y <= at[0]) return frac[0]
    for (let i = 1; i < at.length; i++) {
        if (y <= at[i]) {
            const t = (y - at[i - 1]) / (at[i] - at[i - 1] || 1)
            return frac[i - 1] + (frac[i] - frac[i - 1]) * t
        }
    }
    return 1
}
