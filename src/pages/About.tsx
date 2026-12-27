import { Mark } from "../parts/Mark"
import { Projects } from "../parts/Projects"
import { VALUES } from "../parts/Values"
import { Way } from "../Track"

export const About = () => (
    <>
        <section className="hero about" data-tone="light">
            <h1>We make software you can trust with private things</h1>
            <Mark />
            <div className="lede">
                <p>Compilage is a software design company in India.</p>
            </div>
            <Way className="right" />
        </section>
        <div className="rail" data-tone="light">
            <Way className="left" />
        </div>
        <Projects />
        <section className="values" data-tone="light">
            <h2>How we build</h2>
            <i className="level" data-level="" aria-hidden="true" />
            <div className="columns">
                {VALUES.map(({ icon: Icon, title, text }, i) => (
                    <div key={title}>
                        <i className="end" data-end={i} aria-hidden="true" />
                        <Icon />
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </div>
                ))}
            </div>
        </section>
    </>
)
