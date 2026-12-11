import Layout from "../components/Layout";
import Panel from "../components/Panel";
import { links } from "../data/links";

const linkClass =
    "font-bold underline underline-offset-4 hover:text-gray-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

    export default function Contact() {
    return (
        <Layout
        title="Contact"
        description="Get in touch with Andrei Iobaj by email, LinkedIn or GitHub."
        >
        <h1 className="text-4xl font-bold sm:text-5xl">Contact</h1>

        <Panel title="Email me">
            <p className="mb-4 max-w-prose">
            If you want to get in contact with me, you can do so via email.
            </p>
            <a href={`mailto:${links.email}`} className={`${linkClass} text-xl`}>
            {links.email}
            </a>
        </Panel>

        <Panel title="Find me online">
            <ul className="space-y-3">
            <li>
                <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                >
                LinkedIn
                </a>
            </li>
            <li>
                <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                >
                GitHub
                </a>
            </li>
            <li>
                <a
                href={links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                >
                CV (PDF)
                </a>
            </li>
            </ul>
        </Panel>
        </Layout>
    );
}