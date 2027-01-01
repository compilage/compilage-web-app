import { Legal, type Section } from "../parts/Legal"

const SECTIONS: Section[] = [
    [
        "In short",
        <ul>
            <li>Your Bynox vault stays on your phone. We never receive it, and we cannot open it.</li>
            <li>The Bynox app does send crash reports, a record of when it is opened, and purchase checks. They are described below.</li>
            <li>If you send us a project query, we use it to reply to you and to discuss the project.</li>
            <li>We do not sell your data, show ads or use advertising trackers.</li>
        </ul>,
    ],
    [
        "When you send a project query",
        <>
            <p>The form asks what you want built, what you need, your name and your email address. We also store the time you sent it. We use this only to reply to you and to discuss the project.</p>
            <p>Queries are stored with Supabase, our database provider, in Mumbai, India. Only the person who runs Compilage can read them.</p>
            <p>If a query does not become a project, we delete it within 12 months. If it does, we keep what we need for the project and for legal records.</p>
        </>,
    ],
    [
        "When you email us",
        <p>We receive your email address and whatever you write. Our email is provided by Gmail. We use your message to answer you. Never send a master password, a backup file or a screenshot of your vault.</p>,
    ],
    [
        "When you visit this website",
        <>
            <p>Vercel hosts this website and processes your IP address to deliver its pages. We also use Vercel Web Analytics and Speed Insights to count visits and measure how fast pages load. They record:</p>
            <ul>
                <li>the page you opened and the page that sent you here</li>
                <li>your approximate location, such as country, region and city</li>
                <li>your browser, operating system and type of device</li>
                <li>how quickly the page loaded and responded</li>
            </ul>
            <p>These records are not tied to your name or IP address, and do not use cookies. Vercel recognises a visit by a code made from the request, which it discards after 24 hours.</p>
            <p>If you use the light and dark button, your browser remembers your choice. It is not sent to us.</p>
        </>,
    ],
    [
        "Bynox Password Manager",
        <>
            <p>
                The app also has <a href="https://bynox.compilage.com/privacy/">its own privacy policy</a>, which covers the Bynox website too. This section says the same about the app.
            </p>
            <p>There is no Bynox account and no cloud sync. Your passwords, cards and folders are stored on your phone. Backups go only to the place you choose.</p>
            <p>Sensitive fields such as usernames, passwords and card numbers are encrypted. Some details are not, such as website names, item dates and ordinary folder names.</p>
            <p>The app uses the internet only for the following.</p>
            <h3>Crash reports and app opens</h3>
            <p>If the app crashes or meets certain errors, it sends a report through Google’s Firebase Crashlytics so that we can fix the problem. A report includes:</p>
            <ul>
                <li>what the app was doing when it failed</li>
                <li>your phone model, Android version and app version</li>
                <li>a random ID for that installation of the app</li>
                <li>technical facts about the vault, such as its encryption version, when it was created, and whether a backup copy of its settings or fingerprint unlock exists</li>
            </ul>
            <p>We do not add passwords, card details or other vault items to these reports. Google keeps them for 90 days, then starts removing them. The app has no setting to turn them off.</p>
            <p>The same service records when the app is opened, even if nothing goes wrong, so that we can see how often it crashes. This includes a random ID for that installation of the app, your phone model, Android version, app version and type of network connection. It does not include anything you do in the app or store in your vault.</p>
            <h3>Premium purchases</h3>
            <p>Google Play takes the payment. We never see your card or bank details. To check that a purchase is real, the app sends the purchase token, the product and the app version to our server, which runs on Google Firebase in the United States and asks Google Play. The server also receives your IP address, as any server does. The app repeats this check from time to time.</p>
            <p>We do not keep a database of purchases. The server’s logs record the result of each check: the order ID, the product, the status and time of the purchase, the app version and a scrambled form of the token. These logs are deleted after 30 days.</p>
            <h3>App checks and updates</h3>
            <p>Firebase App Check and Google Play Integrity confirm that the app is genuine. Updates come from Google Play. Google handles this data under its own privacy policy.</p>
            <h3>Deleting your vault</h3>
            <p>Uninstalling the app or clearing its storage deletes the vault from your phone. We cannot bring it back. Backup files you saved elsewhere stay until you delete them.</p>
        </>,
    ],
    [
        "Bynox Authenticator and Som",
        <p>Neither is released yet, so neither collects anything. We will update this policy before they are.</p>,
    ],
    [
        "Companies that handle data for us",
        <>
            <ul>
                <li>
                    <a href="https://supabase.com/privacy">Supabase</a> stores project queries
                </li>
                <li>
                    <a href="https://vercel.com/legal/privacy-policy">Vercel</a> hosts this website and measures visits
                </li>
                <li>
                    <a href="https://policies.google.com/privacy">Google</a> provides our email, Google Play and Firebase
                </li>
            </ul>
            <p>Some of them process data outside India, including in the United States. We share data with anyone else only if the law requires it.</p>
        </>,
    ],
    [
        "Your choices",
        <>
            <p>You can ask us for a copy of the data we hold about you, or ask us to correct or delete it. You can also withdraw your consent to our use of a project query at any time. Email us from the address you used, so that we can find your data.</p>
            <p>We cannot see, correct or delete anything in your Bynox vault. Only you can.</p>
            <p>If you are not happy with our answer, you can complain to the data protection authority where you live. In India, that is the Data Protection Board of India.</p>
        </>,
    ],
    [
        "Children",
        <p>The project query form is for adults. If you are under 18, ask a parent or guardian to write to us. If you think a child has sent us their details, tell us and we will delete them.</p>,
    ],
    [
        "Changes to this policy",
        <p>When we change this policy, we will post the new version here and change the date at the top.</p>,
    ],
]

export const Privacy = () => (
    <Legal
        title="Privacy policy"
        intro="What this website and the Bynox apps collect, why, and what you can ask us to do with it."
        updated="1 January 2027"
        sections={SECTIONS}
        subject="Privacy question"
    />
)
