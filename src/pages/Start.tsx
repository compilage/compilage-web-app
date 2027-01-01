import { motion } from "motion/react"
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { KINDS, sendEnquiry, type Enquiry } from "../enquiries"
import { Copy } from "../parts/Copy"
import { EMAIL, mailto } from "../site"
import { Way } from "../Track"

const POP = { type: "spring", bounce: 0.3, visualDuration: 0.4 } as const
const EMPTY: Enquiry = { kind: "", message: "", name: "", email: "" }
type Errors = Partial<Record<keyof Enquiry, string>>

const Browser = () => (
    <>
        <rect x="6" y="12" width="108" height="76" rx="12" />
        <path d="M6 34H114M20 23h.1M32 23h.1" />
    </>
)
const Handset = () => (
    <>
        <rect x="34" y="6" width="52" height="88" rx="13" />
        <path d="M54 82h12" />
    </>
)
const Pair = () => (
    <>
        <path d="M66 82H16A10 10 0 0 1 6 72V24A10 10 0 0 1 16 14H92A10 10 0 0 1 102 24V28M6 34H66" />
        <rect x="78" y="40" width="36" height="54" rx="10" />
    </>
)
const ART = [Browser, Handset, Pair]

function check(e: Enquiry): Errors {
    const errors: Errors = {}
    if (!e.kind) errors.kind = "Choose what you want built."
    if (!e.message.trim()) errors.message = "Tell us what you need."
    if (!e.name.trim()) errors.name = "Enter your name."
    if (!/^\S+@\S+\.\S+$/.test(e.email.trim())) errors.email = "Enter an email address like name@example.com."
    return errors
}

const summary = (e: Enquiry) => `Project: ${e.kind}\nName: ${e.name}\nEmail: ${e.email}\n\n${e.message}`

const Problem = ({ id, text }: { id: string; text?: string }) =>
    text ? (
        <p className="problem" id={id}>
            {text}
        </p>
    ) : null

const Enter = () => (
    <div className="rail">
        <i className="way enter" data-start="right" aria-hidden="true" />
        <Way className="right" />
    </div>
)

const Step = ({ children, last, live }: { children: ReactNode; last?: boolean; live?: boolean }) => (
    <div className={`step ${live ? "live" : ""}`}>
        <i className="station" data-stop={last ? "" : undefined} aria-hidden="true" />
        {children}
    </div>
)

function Form({ value, onChange, onSent }: { value: Enquiry; onChange: (e: Enquiry) => void; onSent: (e: Enquiry) => void }) {
    const [errors, setErrors] = useState<Errors>({})
    const [failed, setFailed] = useState(false)
    const [busy, setBusy] = useState(false)
    const form = useRef<HTMLFormElement>(null)

    const set = (key: keyof Enquiry, text: string) => {
        onChange({ ...value, [key]: text })
        if (errors[key]) setErrors({ ...errors, [key]: undefined })
    }
    const submit = async (e: FormEvent) => {
        e.preventDefault()
        if (busy) return
        const found = check(value)
        setErrors(found)
        const first = Object.keys(found)[0]
        if (first) return form.current!.querySelector<HTMLElement>(`[name="${first}"]`)!.focus()
        const clean = { kind: value.kind, message: value.message.trim(), name: value.name.trim(), email: value.email.trim() }
        setBusy(true)
        setFailed(false)
        try {
            await sendEnquiry(clean)
            onSent(clean)
        } catch (error) {
            console.error(error)
            setFailed(true)
            setBusy(false)
        }
    }
    const field = (key: "message" | "name" | "email") => ({
        id: key,
        name: key,
        value: value[key],
        required: true,
        "aria-invalid": !!errors[key],
        "aria-describedby": errors[key] ? `${key}-problem` : undefined,
        onChange: (e: { target: { value: string } }) => set(key, e.target.value),
    })

    return (
        <form ref={form} onSubmit={submit} noValidate>
            <fieldset className="kinds" aria-describedby={errors.kind ? "kind-problem" : undefined}>
                <legend>I want to build</legend>
                <div>
                    {KINDS.map((kind, i) => {
                        const Art = ART[i]
                        const on = value.kind === kind
                        return (
                            <label key={kind}>
                                <input type="radio" name="kind" value={kind} checked={on} required onChange={() => set("kind", kind)} />
                                {on && <motion.i layoutId="kind" transition={POP} />}
                                <motion.svg viewBox="0 0 120 100" aria-hidden="true" animate={{ y: on ? -6 : 0 }} transition={POP}>
                                    <Art />
                                </motion.svg>
                                <span>{kind}</span>
                            </label>
                        )
                    })}
                </div>
                <Problem id="kind-problem" text={errors.kind} />
            </fieldset>
            <div className="rail">
                <Way className="left" />
            </div>
            <div className="steps">
                <Step>
                    <label htmlFor="message">What do you need?</label>
                    <p>What it should do, and who it is for.</p>
                    <textarea {...field("message")} rows={6} maxLength={2000} />
                    <Problem id="message-problem" text={errors.message} />
                </Step>
                <Step>
                    <div className="two">
                        <div>
                            <label htmlFor="name">Your name</label>
                            <input {...field("name")} autoComplete="name" maxLength={100} />
                            <Problem id="name-problem" text={errors.name} />
                        </div>
                        <div>
                            <label htmlFor="email">Your email</label>
                            <input {...field("email")} type="email" autoComplete="email" maxLength={200} />
                            <Problem id="email-problem" text={errors.email} />
                        </div>
                    </div>
                    {/* A new tab, because leaving this page would clear the form */}
                    <p className="consent">
                        We use these details only to reply and to discuss your project. Read our{" "}
                        <a href="/privacy" target="_blank">
                            privacy policy (opens in a new tab)
                        </a>
                        .
                    </p>
                </Step>
                <Step last>
                    <button className="btn main" aria-disabled={busy}>
                        {busy ? "Sending…" : "Send query"}
                    </button>
                    <div role="alert">
                        {failed && (
                            <>
                                <p className="problem">Your query was not sent. Try again, or email it to {EMAIL}.</p>
                                <div className="actions">
                                    <a className="btn" href={mailto(`New project: ${value.kind}`, summary(value))}>
                                        Send by email
                                    </a>
                                    <Copy text={summary(value)} label="Copy query" failed="Could not copy" />
                                </div>
                            </>
                        )}
                    </div>
                </Step>
            </div>
        </form>
    )
}

function Sent({ value, onAgain }: { value: Enquiry; onAgain: () => void }) {
    return (
        <>
            <dl className="sent">
                <div>
                    <dt>Project</dt>
                    <dd>{value.kind}</dd>
                </div>
                <div>
                    <dt>What you need</dt>
                    <dd>{value.message}</dd>
                </div>
                <div>
                    <dt>Reply to</dt>
                    <dd>
                        {value.name}, {value.email}
                    </dd>
                </div>
            </dl>
            <div className="rail">
                <Way className="left" />
            </div>
            <div className="steps">
                <Step last live>
                    <button type="button" className="btn" onClick={onAgain}>
                        Write another
                    </button>
                </Step>
            </div>
        </>
    )
}

export function Start() {
    const [value, setValue] = useState(EMPTY)
    const [sent, setSent] = useState(false)
    const title = useRef<HTMLHeadingElement>(null)
    const first = useRef(true)

    useEffect(() => {
        if (first.current) {
            first.current = false
            return
        }
        window.scrollTo(0, 0)
        title.current?.focus({ preventScroll: true })
    }, [sent])

    return (
        <section className="chero start" data-tone="light">
            <h1 ref={title} tabIndex={-1}>
                {sent ? "Thank you. We have your query" : "What can we build for you?"}
            </h1>
            <p>
                {sent ? `We will reply to ${value.email}.` : "Tell us about the website or Android app you have in mind."}
            </p>
            <Enter />
            {sent ? (
                <Sent
                    value={value}
                    onAgain={() => {
                        setValue({ ...EMPTY, name: value.name, email: value.email })
                        setSent(false)
                    }}
                />
            ) : (
                <Form
                    value={value}
                    onChange={setValue}
                    onSent={(e) => {
                        setValue(e)
                        setSent(true)
                    }}
                />
            )}
        </section>
    )
}
