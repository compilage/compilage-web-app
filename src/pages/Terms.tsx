import { Link } from "../nav"
import { Legal, type Section } from "../parts/Legal"

const SECTIONS: Section[] = [
    [
        "Agreeing to these terms",
        <p>
            These terms apply when you use this website or Bynox Password Manager. If you do not agree with them, please do not use them. Our <Link to="/privacy">privacy policy</Link> explains how we handle
            data.
        </p>,
    ],
    [
        "Project queries",
        <>
            <p>Sending a query is free. It does not commit you or us to anything, and we may not be able to take on every project.</p>
            <p>If we decide to work together, we will agree the scope, price, payment, timeline and ownership in writing first. That agreement applies to the project, not these terms.</p>
            <p>Please give correct contact details, and leave confidential information out of the first message.</p>
        </>,
    ],
    [
        "Using Bynox Password Manager",
        <>
            <p>The app is for personal use on Android. Please use it lawfully, and do not try to reverse engineer or exploit it.</p>
            <p>If you find a security problem, email us the steps that show it. Please give us a chance to fix it before you share it publicly.</p>
        </>,
    ],
    [
        "Your master password and backups",
        <>
            <p>You are responsible for your master password. It is never stored, so nobody can recover or reset it, including us. If you forget it, your vault cannot be opened.</p>
            <p>There is no cloud copy of your vault. If your phone is lost, damaged or reset, a backup you made is the only way to get it back. A backup opens only with the master password that was in use when it was made.</p>
        </>,
    ],
    [
        "Premium",
        <>
            <p>The app is free to use. Premium is a one-time purchase through Google Play, not a subscription. Google Play shows the price before you buy.</p>
            <p>Google Play handles payments and refunds under its own policies. If you change phones, you can restore Premium with the same Google account.</p>
        </>,
    ],
    [
        "Planned features and apps",
        <p>Features marked “Coming soon”, Bynox Authenticator and Som are not released. They may change, be delayed or be dropped. Please choose Bynox for what it does today.</p>,
    ],
    [
        "Names and content",
        <p>The Compilage and Bynox names, logos, text and designs belong to Compilage. Please ask before you reuse them. Open-source parts of our software stay under their own licences.</p>,
    ],
    [
        "Our responsibility to you",
        <>
            <p>We work to keep this website and the app reliable and secure, but we provide them as they are and cannot promise that they will always work without faults. No independent security audit of Bynox has been published.</p>
            <p>As far as the law allows, we are not responsible for losses caused by a forgotten master password, a missing backup, a lost or damaged phone, or a phone that is not secure.</p>
            <p>Nothing in these terms takes away rights that the law gives you.</p>
        </>,
    ],
    [
        "Links to other websites",
        <p>We link to services such as YouTube, GitHub and Google Play. They have their own terms, and we do not control them.</p>,
    ],
    [
        "Changes to these terms",
        <p>When we change these terms, we will post the new version here and change the date at the top.</p>,
    ],
    [
        "Law",
        <p>Indian law applies to these terms, and courts in India handle any dispute. Please write to us first, so that we can try to put things right.</p>,
    ],
]

export const Terms = () => (
    <Legal
        title="Terms and conditions"
        intro="The rules for using this website and Bynox Password Manager."
        updated="1 January 2027"
        sections={SECTIONS}
        subject="Question about the terms"
    />
)
