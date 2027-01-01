import type { ReactNode } from "react"
import { EMAIL, mailto } from "../site"
import { Way } from "../Track"

export type Section = [title: string, body: ReactNode]

/** A page of plain text. Each section is a station, and the track ends at the contact button. */
export const Legal = ({ title, intro, updated, sections, subject }: { title: string; intro: string; updated: string; sections: Section[]; subject: string }) => (
    <section className="chero start legal" data-tone="light">
        <h1>{title}</h1>
        <p>{intro}</p>
        <p className="cap">Last updated {updated}</p>
        <div className="rail">
            <i className="way enter" data-start="right" aria-hidden="true" />
            <Way className="right" />
        </div>
        <div className="rail">
            <Way className="left" />
        </div>
        <div className="steps">
            {sections.map(([name, body]) => (
                <div className="step" key={name}>
                    <i className="station" aria-hidden="true" />
                    <h2>{name}</h2>
                    {body}
                </div>
            ))}
            <div className="step live">
                <i className="station" data-stop="" aria-hidden="true" />
                <h2>Contact us</h2>
                <p>
                    Compilage, India. Write to <a href={mailto(subject)}>{EMAIL}</a>. We aim to reply within 5 business days.
                </p>
                <div className="actions">
                    <a className="btn main" href={mailto(subject)}>
                        Write an email
                    </a>
                </div>
            </div>
        </div>
    </section>
)
