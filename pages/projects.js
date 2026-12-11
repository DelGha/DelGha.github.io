import Layout from "../components/Layout";
import Panel from "../components/Panel";
import { projects } from "../data/projects";
import { links } from "../data/links";

const linkClass =
    "font-bold underline underline-offset-4 hover:text-gray-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function Projects() {
    return (
        <Layout
        title="Projects"
        description="Projects by Andrei Iobaj: an Arduino robotic arm, an Among Us simulator in first-order logic, React e-commerce sites and this website."
        >
        <h1 className="text-4xl font-bold sm:text-5xl">Projects</h1>

        {projects.map((project) => (
            <Panel key={project.title} title={project.title}>
            <p className="max-w-prose">{project.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                <li
                    key={tag}
                    className="border border-white/50 px-2 py-0.5 text-sm text-gray-200"
                >
                    {tag}
                </li>
                ))}
            </ul>
            {project.href && (
                <p className="mt-5">
                <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                >
                    See the code on GitHub
                </a>
                </p>
            )}
            </Panel>
        ))}

        <p className="text-center">
            More of my work is on{" "}
            <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            >
            my GitHub profile
            </a>
            .
        </p>
        </Layout>
    );
}