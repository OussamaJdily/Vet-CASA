"use client"

import * as React from "react"
import { useEffect, useMemo, useRef } from "react"

interface Props {
    text: string
    href: string
    bandColor: string
    textColor: string
    font: any
    fontSize: number
    bandWidth: number
    speed: number
    hoverBoost: number
    scrollBoost: number
    direction: "forward" | "reverse"
    orientation: "auto" | "horizontal" | "vertical"
    style?: React.CSSProperties
}

const VB_W = 1000
const VB_H = 520

function buildPath(vertical: boolean): string {
    // lemniscate of Bernoulli, closed, drawn as a smooth polyline
    const a = 430
    const cx = VB_W / 2
    const cy = VB_H / 2
    const steps = 360
    let d = ""
    for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2 + Math.PI / 2
        const s = Math.sin(t)
        const c = Math.cos(t)
        const den = 1 + s * s
        const u = (a * c) / den
        const w = (a * s * c * 1.18) / den
        const x = vertical ? VB_H / 2 + w : cx + u
        const y = vertical ? VB_W / 2 + u : cy + w
        d += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2) + " "
    }
    return d + "Z"
}

/**
 */
export default function LoopText(props: Props) {
    const {
        text = "Let’s twist something new ✦ hello@kringle.design ✦ ",
        href = "",
        bandColor = "#FF4D1A",
        textColor = "#111111",
        font,
        fontSize = 34,
        bandWidth = 66,
        speed = 60,
        hoverBoost = 3,
        scrollBoost = 1,
        direction = "forward",
        orientation = "auto",
        style,
    } = props
    const isStatic = false
    const rootRef = useRef<any>(null)
    const Tag: any = href ? "a" : "div"
    const [tall, setTall] = React.useState(false)
    useEffect(() => {
        const el = rootRef.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((ents) => {
            const r = ents[0] && ents[0].contentRect
            if (r && r.width > 0) setTall(r.height > r.width * 1.15)
        })
        ro.observe(el)
        return () => ro.disconnect()
    }, [])
    const vertical = orientation === "vertical" || (orientation === "auto" && tall)
    const d = useMemo(() => buildPath(vertical), [vertical])
    const pathRef = useRef<SVGPathElement>(null)
    const measureRef = useRef<SVGTextElement>(null)
    const textPathRef = useRef<SVGTextPathElement>(null)
    const pid = "loop" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const unit = text && text.trim().length ? text : "Let’s twist something new ✦ "
    const [layout, setLayout] = React.useState({ count: 12, spacing: 0, unitLen: 0, total: 0 })
    const hoverRef = useRef(false)
    const propsRef = useRef(props)
    propsRef.current = props

    const fontStyle: React.CSSProperties = {
        fontFamily: (font && font.fontFamily) || "\"Bricolage Grotesque\", sans-serif",
        fontWeight: (font && font.fontWeight) || 600,
        fontStyle: (font && font.fontStyle) || "normal",
    }

    // fit an exact whole number of repeats around the loop so the seam is invisible
    useEffect(() => {
        const path = pathRef.current
        const m = measureRef.current
        if (!path || !m) return
        const fit = () => {
            const total = path.getTotalLength()
            const natural = m.getComputedTextLength()
            if (!natural || !total) return
            const count = Math.max(1, Math.round(total / natural))
            const unitLen = total / count
            const chars = Math.max(1, Array.from(unit).length)
            const spacing = (unitLen - natural) / chars
            setLayout({ count, spacing, unitLen, total })
        }
        fit()
        const fonts: any = (document as any).fonts
        if (fonts && fonts.ready) fonts.ready.then(fit).catch(() => {})
        const t = window.setTimeout(fit, 600)
        return () => window.clearTimeout(t)
    }, [unit, fontSize, fontStyle.fontFamily, fontStyle.fontWeight, vertical])

    useEffect(() => {
        if (isStatic || !layout.unitLen) return
        const tp = textPathRef.current
        if (!tp) return
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        let raf = 0
        let last = performance.now()
        let offset = 0
        let boost = 1
        let scrollVel = 0
        let lastY = window.scrollY
        const onScroll = () => {
            const y = window.scrollY
            scrollVel += Math.abs(y - lastY) * 0.02 * (propsRef.current.scrollBoost ?? 1)
            lastY = y
        }
        window.addEventListener("scroll", onScroll, { passive: true })
        const tick = (now: number) => {
            const p = propsRef.current
            const dt = Math.min(0.05, (now - last) / 1000)
            last = now
            const target = hoverRef.current ? Math.max(1, p.hoverBoost ?? 3) : 1
            boost += (target - boost) * 0.06
            scrollVel *= 0.92
            const v = reduce ? 0 : (p.speed ?? 60) * (boost + Math.min(4, scrollVel))
            const dir = p.direction === "reverse" ? 1 : -1
            offset += dir * v * dt
            const u = layout.unitLen
            offset = ((offset % u) + u) % u
            tp.setAttribute("startOffset", String(offset - u))
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScroll)
        }
    }, [isStatic, layout.unitLen])

    const repeated = useMemo(() => {
        let s = ""
        for (let i = 0; i < layout.count + 1; i++) s += unit
        return s
    }, [unit, layout.count])

    return (
        <Tag
            ref={rootRef}
            href={href || undefined}
            onMouseEnter={() => (hoverRef.current = true)}
            onMouseLeave={() => (hoverRef.current = false)}
            style={{
                position: "relative",
                display: "block",
                width: "100%",
                height: "100%",
                minWidth: 120,
                minHeight: 60,
                textDecoration: "none",
                cursor: href ? "pointer" : "default",
                ...style,
            }}
        >
            <svg
                viewBox={vertical ? "0 0 " + VB_H + " " + VB_W : "0 0 " + VB_W + " " + VB_H}
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid meet"
                style={{ display: "block", overflow: "visible" }}
                aria-label={unit}
                role="img"
            >
                <defs>
                    <path id={pid} ref={pathRef} d={d} />
                </defs>
                <path d={d} fill="none" stroke={bandColor} strokeWidth={bandWidth} strokeLinejoin="round" />
                <text ref={measureRef} style={{ ...fontStyle, fontSize, visibility: "hidden" } as any} x={-9999} y={-9999}>
                    {unit}
                </text>
                <text
                    fill={textColor}
                    dominantBaseline="central"
                    style={{ ...fontStyle, fontSize, letterSpacing: layout.spacing + "px", whiteSpace: "pre" } as any}
                >
                    <textPath ref={textPathRef} href={"#" + pid} startOffset={-layout.unitLen}>
                        {repeated}
                    </textPath>
                </text>
            </svg>
        </Tag>
    )
}
