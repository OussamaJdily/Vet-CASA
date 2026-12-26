"use client"

import * as React from "react"
import { useEffect, useRef } from "react"

const srcOf = (v: any): string => (typeof v === "string" ? v : v && typeof v === "object" ? v.src || "" : "")

/**
 * Image Trail
 * Photos pop out of the cursor as it moves across the area, then drift and fade.
 * Place it behind your content; it never blocks clicks.
 */
interface Props {
    images: string[]
    size: number
    spacing: number
    lifetime: number
    rotation: number
    radius: number
    style?: React.CSSProperties
}

export default function ImageTrail(props: Props) {
    const { images = [], size = 220, spacing = 90, lifetime = 1.1, rotation = 10, radius = 14, style } = props
    const isStatic = false
    const ref = useRef<HTMLDivElement>(null)
    const propsRef = useRef(props)
    propsRef.current = props
    const list = (images || []).map(srcOf).filter(Boolean)

    useEffect(() => {
        if (isStatic) return
        const host = ref.current
        if (!host) return
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        if (reduce) return
        // preload
        list.forEach((src) => {
            const i = new Image()
            i.src = src
        })
        let lastX = -9999
        let lastY = -9999
        let idx = 0
        let z = 1
        const onMove = (e: PointerEvent) => {
            const p = propsRef.current
            const imgs = (p.images || []).map(srcOf).filter(Boolean)
            if (!imgs.length) return
            const r = host.getBoundingClientRect()
            const x = e.clientX - r.left
            const y = e.clientY - r.top
            if (x < 0 || y < 0 || x > r.width || y > r.height) {
                lastX = -9999
                return
            }
            const d = Math.hypot(x - lastX, y - lastY)
            if (d < (p.spacing ?? 90)) return
            const dx = lastX < -999 ? 0 : x - lastX
            const dy = lastY < -999 ? 0 : y - lastY
            lastX = x
            lastY = y
            const s = p.size ?? 220
            const el = document.createElement("div")
            const src = imgs[idx++ % imgs.length]
            const rot = (Math.random() * 2 - 1) * (p.rotation ?? 10)
            el.style.cssText = `position:absolute;left:${x - s * 0.5}px;top:${y - s * 0.65}px;width:${s}px;height:${s * 1.3}px;border-radius:${p.radius ?? 14}px;background:url("${src}") center/cover;pointer-events:none;z-index:${z++};will-change:transform,opacity;box-shadow:0 24px 48px rgba(0,0,0,0.25)`
            host.appendChild(el)
            const life = (p.lifetime ?? 1.1) * 1000
            const anim = el.animate(
                [
                    { transform: `translate(0px,0px) scale(0.3) rotate(${rot * 0.3}deg)`, opacity: 0 },
                    { transform: `translate(${dx * 0.15}px,${dy * 0.15}px) scale(1) rotate(${rot}deg)`, opacity: 1, offset: 0.22 },
                    { transform: `translate(${dx * 0.5}px,${dy * 0.5 + 40}px) scale(0.9) rotate(${rot * 1.4}deg)`, opacity: 1, offset: 0.7 },
                    { transform: `translate(${dx * 0.6}px,${dy * 0.6 + 80}px) scale(0.6) rotate(${rot * 1.6}deg)`, opacity: 0 },
                ],
                { duration: life, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
            )
            anim.onfinish = () => el.remove()
        }
        window.addEventListener("pointermove", onMove, { passive: true })
        return () => {
            window.removeEventListener("pointermove", onMove)
            while (host.firstChild) host.removeChild(host.firstChild)
        }
    }, [isStatic, list.join("|")])

    const base: React.CSSProperties = {
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        isolation: "isolate",
        ...style,
    }

    if (isStatic) {
        // canvas preview: a few photos frozen mid-trail
        const spots = [
            [18, 30, -8],
            [34, 58, 6],
            [62, 26, -4],
            [80, 55, 9],
        ]
        return (
            <div style={base}>
                {spots.map(([l, t, r], i) =>
                    list[i] ? (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                left: `${l}%`,
                                top: `${t}%`,
                                width: size * 0.8,
                                height: size * 1.04,
                                transform: `translate(-50%,-50%) rotate(${r}deg)`,
                                borderRadius: radius,
                                background: `url("${list[i]}") center/cover`,
                                opacity: 0.9,
                            }}
                        />
                    ) : null
                )}
            </div>
        )
    }
    return <div ref={ref} style={base} />
}

ImageTrail.displayName = "Image Trail"
