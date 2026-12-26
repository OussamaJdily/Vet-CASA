"use client"

import * as React from "react"
import { useEffect, useRef, useState } from "react"

interface Item {
    quote: string
    name: string
    role: string
    image?: any
    color: string
    ink: string
}

interface Props {
    items: Item[]
    autoplay: number
    quoteFont: any
    bodyFont: any
    quoteSize: number
    buttonColor: string
    buttonInk: string
    lineColor: string
    counterColor: string
    style?: React.CSSProperties
}

const srcOf = (v: any): string => (typeof v === "string" ? v : v && typeof v === "object" ? v.src || "" : "")

const FAN = [
    { x: 0, y: 0, r: 0 },
    { x: 26, y: 14, r: 4.5 },
    { x: -24, y: 26, r: -5.5 },
    { x: 40, y: 36, r: 8 },
    { x: -36, y: 44, r: -9 },
]
const TILT = [-1.6, 1.4, -1.0, 1.8, -1.2, 1.1]

const DEFAULT_ITEMS: Item[] = [
    {
        quote: "They turned a sleepy swimwear label into the brand everyone screenshots. Sales doubled before summer even started.",
        name: "Inès Carvalho",
        role: "Brand Director, Maré Swim",
        color: "#FFE27A",
        ink: "#111111",
    },
    {
        quote: "Kringle doesn’t do safe. Our new identity had people queueing around the block on opening day.",
        name: "Theo Lindqvist",
        role: "Founder, Hollow Coffee",
        color: "#2D46F0",
        ink: "#FFFFFF",
    },
    {
        quote: "Four weeks, one campaign, three times the engagement. They think like strategists and play like artists.",
        name: "Margit Szabó",
        role: "CMO, Atelier Oro",
        color: "#CFF26A",
        ink: "#111111",
    },
]

/**
 */
export default function QuoteDeck(props: Props) {
    const {
        items,
        autoplay = 6,
        quoteFont,
        bodyFont,
        quoteSize = 30,
        buttonColor = "#FF4D1A",
        buttonInk = "#111111",
        lineColor = "rgba(17,17,17,0.18)",
        counterColor = "#111111",
        style,
    } = props
    const list: Item[] = items && items.length ? items : DEFAULT_ITEMS
    const n = list.length
    const isStatic = false
    const wrapRef = useRef<HTMLDivElement>(null)
    const [width, setWidth] = useState(720)
    const [order, setOrder] = useState<number[]>(() => list.map((_, i) => i))
    const [dragX, setDragX] = useState(0)
    const [dragging, setDragging] = useState(false)
    const [flying, setFlying] = useState<{ idx: number; dir: number } | null>(null)
    const [hover, setHover] = useState(false)
    const [inView, setInView] = useState(false)
    const drag = useRef({ startX: 0, lastX: 0, lastT: 0, vel: 0, moved: false })
    const busy = useRef(false)

    useEffect(() => {
        if (order.length !== n) setOrder(list.map((_, i) => i))
    }, [n])

    useEffect(() => {
        const el = wrapRef.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((ents) => {
            const w = ents[0] ? ents[0].contentRect.width : 0
            if (w > 0) setWidth(w)
        })
        ro.observe(el)
        const io = new IntersectionObserver((ents) => setInView(!!(ents[0] && ents[0].isIntersecting)), { threshold: 0.25 })
        io.observe(el)
        return () => {
            ro.disconnect()
            io.disconnect()
        }
    }, [])

    const flyOff = (dir: number) => {
        if (busy.current || n < 2) return
        busy.current = true
        const top = order[0]
        setFlying({ idx: top, dir })
        setDragX(0)
        window.setTimeout(() => {
            setOrder((o) => o.slice(1).concat(o[0]))
            setFlying(null)
            window.setTimeout(() => (busy.current = false), 120)
        }, 420)
    }
    const prev = () => {
        if (busy.current || n < 2) return
        busy.current = true
        setOrder((o) => [o[o.length - 1]].concat(o.slice(0, -1)))
        window.setTimeout(() => (busy.current = false), 450)
    }

    // auto-advance while visible and not being handled
    useEffect(() => {
        if (isStatic || !autoplay || autoplay <= 0 || !inView || hover || dragging) return
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (reduce) return
        const t = window.setTimeout(() => flyOff(1), autoplay * 1000)
        return () => window.clearTimeout(t)
    }, [order, autoplay, inView, hover, dragging, isStatic])

    const onDown = (e: React.PointerEvent) => {
        if (busy.current) return
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
        drag.current = { startX: e.clientX, lastX: e.clientX, lastT: performance.now(), vel: 0, moved: false }
        setDragging(true)
    }
    const onMove = (e: React.PointerEvent) => {
        if (!dragging) return
        const now = performance.now()
        const dx = e.clientX - drag.current.startX
        const dt = Math.max(1, now - drag.current.lastT)
        drag.current.vel = (e.clientX - drag.current.lastX) / dt
        drag.current.lastX = e.clientX
        drag.current.lastT = now
        if (Math.abs(dx) > 4) drag.current.moved = true
        setDragX(dx)
    }
    const onUp = () => {
        if (!dragging) return
        setDragging(false)
        const v = drag.current.vel
        if (Math.abs(dragX) > 110 || Math.abs(v) > 0.7) flyOff(dragX + v * 100 >= 0 ? 1 : -1)
        else setDragX(0)
    }

    const compact = width < 560
    const cardW = compact ? Math.min(width - 28, 440) : Math.min(660, width - 28)
    const cardH = compact ? Math.round(cardW * 0.62) + 300 : 380
    const deckH = cardH + 70
    const qFont: React.CSSProperties = {
        fontFamily: (quoteFont && quoteFont.fontFamily) || "\"Bricolage Grotesque\", sans-serif",
        fontWeight: (quoteFont && quoteFont.fontWeight) || 600,
        letterSpacing: "-0.02em",
    }
    const bFont: React.CSSProperties = {
        fontFamily: (bodyFont && bodyFont.fontFamily) || "Geist, sans-serif",
        fontWeight: (bodyFont && bodyFont.fontWeight) || 400,
    }
    const qSize = compact ? Math.max(18, Math.round(quoteSize * 0.72)) : quoteSize

    const cardStyle = (idx: number): React.CSSProperties => {
        const depth = order.indexOf(idx)
        const f = FAN[Math.min(depth, FAN.length - 1)]
        const tilt = TILT[idx % TILT.length]
        let tf = ""
        let transition = "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease"
        let opacity = depth > 4 ? 0 : 1
        if (flying && flying.idx === idx) {
            tf = "translate(" + flying.dir * (width * 0.9 + 200) + "px, -60px) rotate(" + flying.dir * 26 + "deg)"
            transition = "transform 0.45s cubic-bezier(0.55, 0, 0.75, 0.3), opacity 0.45s ease"
            opacity = 0
        } else if (depth === 0) {
            tf = "translate(" + dragX + "px, " + Math.abs(dragX) * -0.06 + "px) rotate(" + (tilt + dragX * 0.045) + "deg)"
            if (dragging) transition = "none"
        } else {
            tf = "translate(" + f.x + "px, " + f.y + "px) rotate(" + (f.r + tilt) + "deg) scale(" + (1 - depth * 0.035) + ")"
        }
        return {
            position: "absolute",
            left: "50%",
            top: 0,
            width: cardW,
            height: cardH,
            marginLeft: -cardW / 2,
            marginTop: 0,
            marginRight: 0,
            marginBottom: 0,
            transform: tf,
            transformOrigin: "50% 80%",
            transition,
            opacity,
            zIndex: flying && flying.idx === idx ? 50 : n - depth,
            borderRadius: 26,
            background: list[idx].color,
            color: list[idx].ink,
            boxShadow: depth === 0 ? "0 30px 60px -20px rgba(17,17,17,0.35), 0 8px 18px -6px rgba(17,17,17,0.18)" : "0 14px 30px -14px rgba(17,17,17,0.25)",
            overflow: "hidden",
            display: "flex",
            flexDirection: compact ? "column" : "row",
            padding: 14,
            gap: compact ? 16 : 26,
            boxSizing: "border-box",
            cursor: depth === 0 ? (dragging ? "grabbing" : "grab") : "default",
            touchAction: depth === 0 ? "pan-y" : "auto",
            userSelect: "none",
            pointerEvents: depth === 0 ? "auto" : "none",
        }
    }

    const top = order[0] ?? 0
    const pad = (k: number) => (k < 10 ? "0" + k : String(k))
    const roundBtn = (filled: boolean): React.CSSProperties => ({
        width: 54,
        height: 54,
        borderRadius: 999,
        border: filled ? "none" : "1.5px solid " + lineColor,
        background: filled ? buttonColor : "transparent",
        color: filled ? buttonInk : counterColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: 0,
    })
    const arrow = (dir: number) => (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
            <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )

    return (
        <div
            ref={wrapRef}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", ...style }}
        >
            <div style={{ position: "relative", width: "100%", height: deckH, flexShrink: 0 }} aria-live="polite">
                {list.map((it, idx) => {
                    const src = srcOf(it.image)
                    const depth = order.indexOf(idx)
                    return (
                        <figure
                            key={idx}
                            style={cardStyle(idx)}
                            aria-hidden={depth !== 0}
                            onPointerDown={depth === 0 ? onDown : undefined}
                            onPointerMove={depth === 0 ? onMove : undefined}
                            onPointerUp={depth === 0 ? onUp : undefined}
                            onPointerCancel={depth === 0 ? onUp : undefined}
                        >
                            <div
                                style={{
                                    flex: compact ? "0 0 auto" : "0 0 38%",
                                    height: compact ? Math.round(cardW * 0.62) : "100%",
                                    borderRadius: 16,
                                    overflow: "hidden",
                                    background: "rgba(0,0,0,0.08)",
                                }}
                            >
                                {src ? (
                                    <img
                                        src={src}
                                        alt={it.name}
                                        draggable={false}
                                        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", display: "block" }}
                                    />
                                ) : null}
                            </div>
                            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: compact ? "0 8px 10px" : "18px 18px 14px 0", minWidth: 0 }}>
                                <blockquote style={{ margin: 0, ...qFont, fontSize: qSize, lineHeight: 1.12, textWrap: "pretty" } as any}>
                                    <span style={{ display: "block", fontSize: qSize * 2.2, lineHeight: 0.7, height: qSize * 1.05, opacity: 0.9 }}>“</span>
                                    {it.quote}
                                </blockquote>
                                <figcaption style={{ ...bFont, display: "flex", flexDirection: "column", gap: 2, marginTop: 14 }}>
                                    <span style={{ fontSize: 16, fontWeight: 600 }}>{it.name}</span>
                                    <span style={{ fontSize: 14, opacity: 0.72 }}>{it.role}</span>
                                </figcaption>
                            </div>
                        </figure>
                    )
                })}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 26, ...bFont, color: counterColor }}>
                <button type="button" aria-label="Previous testimonial" onClick={prev} style={roundBtn(false)}>
                    {arrow(-1)}
                </button>
                <span style={{ fontSize: 15, fontVariantNumeric: "tabular-nums", minWidth: 64, textAlign: "center" }}>
                    {pad(top + 1)} / {pad(n)}
                </span>
                <button type="button" aria-label="Next testimonial" onClick={() => flyOff(1)} style={roundBtn(true)}>
                    {arrow(1)}
                </button>
            </div>
        </div>
    )
}
