"use client"

import * as React from "react"

// Order Form — a fill-in-the-blanks contact form.
// Works out of the box: without an Endpoint it opens the visitor's email app
// with a ready-made message to your Recipient address.
// Paste a Formspree / Getform / Basin URL into Endpoint to receive submissions directly.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function mix(color: string, pct: number) {
    return "color-mix(in srgb, " + color + " " + pct + "%, transparent)"
}

type Values = { name: string; company: string; service: string; budget: string; email: string; message: string }
type Field = keyof Values
type Status = "idle" | "missing" | "pending" | "success" | "error"
type TextProp =
    | "greeting" | "fromText" | "needText" | "budgetText" | "reachText"
    | "namePlaceholder" | "companyPlaceholder" | "emailPlaceholder"
    | "noteTitle" | "notePlaceholder" | "totalLabel" | "totalText"
    | "buttonLabel" | "pendingLabel" | "successLabel" | "errorLabel" | "successNote" | "missingNote"
    | "recipient" | "subject" | "endpoint" | "displayFont" | "bodyFont"
    | "ink" | "accent" | "muted" | "buttonText" | "errorColor"
type Props = Record<TextProp, string> & { services: string[]; budgets: string[]; style?: React.CSSProperties }

export default function OrderForm(props: Props) {
    const {
        greeting,
        fromText,
        needText,
        budgetText,
        reachText,
        namePlaceholder,
        companyPlaceholder,
        emailPlaceholder,
        services,
        budgets,
        noteTitle,
        notePlaceholder,
        totalLabel,
        totalText,
        buttonLabel,
        pendingLabel,
        successLabel,
        errorLabel,
        successNote,
        missingNote,
        recipient,
        subject,
        endpoint,
        displayFont,
        bodyFont,
        ink,
        accent,
        muted,
        buttonText,
        errorColor,
        style,
    } = props

    const isStatic = false
    const rootRef = React.useRef<HTMLDivElement>(null)
    const [width, setWidth] = React.useState(1100)
    const [values, setValues] = React.useState<Values>({
        name: "",
        company: "",
        service: "",
        budget: "",
        email: "",
        message: "",
    })
    const [invalid, setInvalid] = React.useState<Partial<Record<Field, boolean>>>({})
    const [status, setStatus] = React.useState<Status>("idle")
    const [hover, setHover] = React.useState(false)
    // Locked until interactive: an early submit would otherwise be sent natively, with the answers in the URL
    const [ready, setReady] = React.useState(false)
    React.useEffect(() => setReady(true), [])
    const uid = "order-form"

    React.useEffect(() => {
        const el = rootRef.current
        if (!el || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver((entries) => {
            const w = entries[0].contentRect.width
            if (w > 0) setWidth(w)
        })
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    const compact = width < 620
    const scale = compact ? 0.62 : Math.max(0.7, Math.min(1, width / 1100))
    const sentenceSize = Math.round(44 * scale)
    const fieldSize = Math.round(38 * scale)
    const fieldW = (w: number) => (compact ? "100%" : Math.round(w * scale) + "px")

    const set = (key: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const v = e.target.value
        setValues((s) => ({ ...s, [key]: v }))
        if (invalid[key]) setInvalid((s) => ({ ...s, [key]: false }))
        if (status === "success" || status === "error") setStatus("idle")
    }

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (status === "pending") return
        const bad = {
            name: !values.name.trim(),
            service: !values.service,
            email: !EMAIL_RE.test(values.email.trim()),
        }
        setInvalid(bad)
        if (bad.name || bad.service || bad.email) {
            setStatus("missing")
            return
        }
        const data = {
            name: values.name.trim(),
            company: values.company.trim(),
            service: values.service,
            budget: values.budget,
            email: values.email.trim(),
            message: values.message.trim(),
        }
        if (endpoint && endpoint.trim()) {
            setStatus("pending")
            try {
                const res = await fetch(endpoint.trim(), {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify(data),
                })
                setStatus(res.ok ? "success" : "error")
            } catch (err) {
                setStatus("error")
            }
            return
        }
        const lines = [
            greeting + " " + data.name + (data.company ? " " + fromText + " " + data.company : "") + ".",
            needText + " " + data.service + (data.budget ? " " + budgetText + " " + data.budget : "") + ".",
            reachText + " " + data.email + ".",
        ]
        if (data.message) lines.push("", data.message)
        const href =
            "mailto:" +
            encodeURIComponent(recipient || "") +
            "?subject=" +
            encodeURIComponent(subject + (data.company ? " · " + data.company : "")) +
            "&body=" +
            encodeURIComponent(lines.join("\n"))
        if (typeof window !== "undefined") window.location.href = href
        setStatus("success")
    }

    const display = "'" + displayFont + "', sans-serif"
    const body = "'" + bodyFont + "', sans-serif"
    const anim = !isStatic

    const css =
        "." + uid + " .of-field{font-family:" + display + ";font-weight:600;font-size:" + fieldSize + "px;line-height:1.2em;color:" + ink + ";" +
        "background:" + mix(accent, 12) + ";border:2px dashed " + mix(accent, 70) + ";border-radius:14px;padding:" +
        Math.round(6 * scale) + "px " + Math.round(18 * scale) + "px " + Math.round(8 * scale) + "px;outline:none;box-sizing:border-box;max-width:100%;margin:0;" +
        (anim ? "transition:background .35s ease,border-color .35s ease;" : "") + "}" +
        "." + uid + " .of-field::placeholder{color:" + mix(ink, 35) + ";opacity:1}" +
        "." + uid + " .of-field:focus{background:" + mix(accent, 18) + ";border-style:solid;border-color:" + accent + "}" +
        "." + uid + " .of-field.of-bad{border-style:solid;border-color:" + errorColor + ";background:" + mix(errorColor, 10) + "}" +
        "." + uid + " select.of-field{appearance:none;-webkit-appearance:none;cursor:pointer;padding-right:" + Math.round(52 * scale) + "px}" +
        "." + uid + " select.of-field.of-empty{color:" + mix(ink, 35) + "}" +
        "." + uid + " select.of-field option{color:#111;font-size:16px}" +
        "." + uid + " .of-note{font-family:" + body + ";font-size:17px;line-height:1.5em;color:" + ink + ";background:" + mix(ink, 4) + ";border:1px solid " + mix(ink, 14) +
        ";border-radius:18px;padding:16px 20px;width:100%;height:140px;resize:vertical;outline:none;box-sizing:border-box;margin:0;" +
        (anim ? "transition:border-color .35s ease;" : "") + "}" +
        "." + uid + " .of-note::placeholder{color:" + mix(ink, 40) + "}" +
        "." + uid + " .of-note:focus{border-color:" + accent + "}"

    const word: React.CSSProperties = {
        fontFamily: display,
        fontWeight: 600,
        fontSize: sentenceSize,
        lineHeight: "1.05em",
        letterSpacing: "-0.035em",
        color: ink,
        margin: 0,
        whiteSpace: compact ? "normal" : "nowrap",
    }

    const field = (key: Field, w: number, placeholder: string, type: string, auto: string) => (
        <input
            className={"of-field" + (invalid[key] ? " of-bad" : "")}
            style={{ width: fieldW(w) }}
            type={type}
            name={key}
            autoComplete={auto}
            placeholder={placeholder}
            value={values[key]}
            onChange={set(key)}
            aria-label={placeholder}
            aria-invalid={!!invalid[key]}
        />
    )

    const select = (key: Field, w: number, options: string[], placeholder: string) => (
        <span style={{ position: "relative", display: "inline-flex", width: fieldW(w), maxWidth: "100%" }}>
            <select
                className={"of-field" + (values[key] ? "" : " of-empty") + (invalid[key] ? " of-bad" : "")}
                style={{ width: "100%" }}
                name={key}
                value={values[key]}
                onChange={set(key)}
                aria-label={placeholder}
                aria-invalid={!!invalid[key]}
            >
                <option value="" disabled>
                    {placeholder}
                </option>
                {(options || []).map((o, i) => (
                    <option key={i} value={o}>
                        {o}
                    </option>
                ))}
            </select>
            <svg
                width={Math.round(14 * scale) + 4}
                height={Math.round(14 * scale) + 4}
                viewBox="0 0 16 16"
                style={{ position: "absolute", right: Math.round(20 * scale), top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
            >
                <path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke={ink} strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </span>
    )

    const dot = compact ? null : <p style={word}>.</p>
    const gap = Math.round(14 * scale)

    const label =
        status === "pending" ? pendingLabel : status === "success" ? successLabel : status === "error" ? errorLabel : buttonLabel

    const footNote =
        status === "success" ? successNote : status === "missing" ? missingNote : null

    return (
        <div ref={rootRef} className={uid} style={{ ...style, width: "100%" }}>
            <style>{css}</style>
            <form onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 34, width: "100%", margin: 0 }}>
                <fieldset disabled={!ready} style={{ display: "contents", border: 0, margin: 0, padding: 0 }}>
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        columnGap: gap,
                        rowGap: compact ? 12 : gap + 4,
                        width: "100%",
                    }}
                >
                    <p style={word}>{greeting}</p>
                    {field("name", 250, namePlaceholder, "text", "name")}
                    <p style={word}>{fromText}</p>
                    {field("company", 250, companyPlaceholder, "text", "organization")}
                    {dot}
                    <p style={word}>{needText}</p>
                    {select("service", 340, services, "pick one")}
                    <p style={word}>{budgetText}</p>
                    {select("budget", 300, budgets, "pick a range")}
                    {dot}
                    <p style={word}>{reachText}</p>
                    {field("email", 430, emailPlaceholder, "email", "email")}
                    {dot}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
                    <p style={{ fontFamily: display, fontWeight: 600, fontSize: 24, lineHeight: "1.15em", letterSpacing: "-0.02em", color: ink, margin: 0 }}>
                        {noteTitle}
                    </p>
                    <textarea
                        className="of-note"
                        name="message"
                        placeholder={notePlaceholder}
                        value={values.message}
                        onChange={set("message")}
                        aria-label={noteTitle}
                    />
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: compact ? "column" : "row",
                        alignItems: compact ? "stretch" : "center",
                        justifyContent: "space-between",
                        gap: 20,
                        paddingTop: 24,
                        borderTop: "2px dashed " + mix(ink, 25),
                        width: "100%",
                    }}
                >
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <p style={{ fontFamily: body, fontSize: 13, lineHeight: "1.3em", color: footNote && status === "missing" ? errorColor : muted, margin: 0 }}>
                            {footNote || totalLabel}
                        </p>
                        <p style={{ fontFamily: display, fontWeight: 600, fontSize: 24, lineHeight: "1.15em", letterSpacing: "-0.02em", color: ink, margin: 0 }}>
                            {totalText}
                        </p>
                    </div>
                    <button
                        type="submit"
                        onMouseEnter={() => setHover(true)}
                        onMouseLeave={() => setHover(false)}
                        disabled={status === "pending"}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 16,
                            width: compact ? "100%" : 320,
                            padding: "18px 20px 18px 26px",
                            borderRadius: 999,
                            border: "none",
                            background: ink,
                            color: buttonText,
                            cursor: status === "pending" ? "progress" : "pointer",
                            fontFamily: body,
                            fontWeight: 500,
                            fontSize: 14,
                            lineHeight: "1.3em",
                            boxSizing: "border-box",
                            transform: anim && hover ? "translateY(-2px)" : "none",
                            transition: anim ? "transform .45s cubic-bezier(.2,.8,.2,1)" : "none",
                        }}
                    >
                        <span>{label}</span>
                        <span
                            style={{
                                width: 30,
                                height: 30,
                                borderRadius: 999,
                                background: accent,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                transform: anim && (hover || status === "success") ? "rotate(45deg)" : "none",
                                transition: anim ? "transform .6s cubic-bezier(.2,.8,.2,1)" : "none",
                            }}
                        >
                            <svg width="14" height="14" viewBox="0 0 16 16">
                                {status === "success" ? (
                                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-45 8 8)" />
                                ) : (
                                    <path d="M4.5 11.5l7-7M6 4.5h5.5V10" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                )}
                            </svg>
                        </span>
                    </button>
                </div>
                </fieldset>
            </form>
        </div>
    )
}

OrderForm.displayName = "Order Form"

OrderForm.defaultProps = {
    greeting: "Hi Kringle, I’m",
    fromText: "from",
    needText: "We need a hand with",
    budgetText: "and the budget is around",
    reachText: "You can reach me at",
    namePlaceholder: "your name",
    companyPlaceholder: "company",
    emailPlaceholder: "name@company.com",
    services: ["a new brand", "a website", "a launch film", "a campaign", "a bit of everything"],
    budgets: ["under €10k", "€10k to €25k", "€25k to €50k", "€50k and up"],
    noteTitle: "Oh, and one more thing…",
    notePlaceholder: "Deadlines, dreams, links, anything that helps.",
    totalLabel: "Total due today",
    totalText: "€0.00, the first call is on us",
    buttonLabel: "Place my order",
    pendingLabel: "Sending…",
    successLabel: "Order placed",
    errorLabel: "Something went wrong, try again",
    successNote: "Thanks! We’ll reply within one working day.",
    missingNote: "Fill in your name, the dish and your email first.",
    recipient: "hello@kringle.design",
    subject: "New project order",
    endpoint: "",
    displayFont: "Bricolage Grotesque",
    bodyFont: "Geist",
    ink: "#111111",
    accent: "#FF4D1A",
    muted: "rgba(17, 17, 17, 0.6)",
    buttonText: "#FFFFFF",
    errorColor: "#D7263D",
}
