import Image from "next/image";
import Link from "next/link";
import Layout from "../components/Layout";
import Panel from "../components/Panel";

const domains = [
  {
    name: "Artificial Intelligence & Problem Solving",
    text: "Exploring how machines can interpret information, recognize patterns, and make decisions. From computer vision and depth estimation to logical reasoning, I enjoy turning complex problems into something a computer can understand.",
  },
  {
    name: "Hardware & Embedded Systems",
    text: "I enjoy working close to the hardware, experimenting with microcontrollers, sensors, communication protocols, and robotics. There's something particularly satisfying about writing software and seeing it come to life in a physical system.",
  },
  {
    name: "Software Engineering & System Design",
    text: "Building applications and systems that solve practical problems. Whether it's developing a distributed application, designing a backend architecture, or creating an interactive frontend, I enjoy understanding how all the pieces fit together.",
  },
];

export default function About() {
  return (
    <Layout
      title="About me"
      description="Andrei Iobaj is a Computer Science student at the Technical University of Cluj-Napoca, interested in AI, hardware and software."
    >
      <Panel>
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
          <Image
            src="/my_picture.png"
            alt="Portrait of Andrei Iobaj"
            width={160}
            height={160}
            priority
            className="h-40 w-40 shrink-0 rounded-full border-2 border-white object-cover"
          />
          <div className="max-w-prose">
            <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
              Andrei Iobaj
            </h1>
            <p className="mb-4 text-lg">
              I&apos;m a Computer Science graduate currently pursuing a Master&apos;s degree in Artificial Intelligence 
              and Vision at the Technical University of Cluj-Napoca.
            </p>
            <p className="text-gray-300">
              {/* Descriere sub titlu */}
            </p>
          </div>
        </div>
      </Panel>

      <Panel title="Why computers">
        <div className="max-w-prose space-y-4">
          <p>
            My fascination with computers started at a young age. What initially began as curiosity about 
            how technology works gradually turned into a genuine passion for understanding, building 
            and experimenting with computer systems.
          </p>
          <p>
            I&apos;ve always enjoyed exploring both sides of technology: the physical hardware that makes 
            everything possible and the software that gives it purpose. Over time, 
            this curiosity evolved into an interest in computer science, intelligent systems, and engineering.
          </p>
        </div>
      </Panel>

      <Panel title="What interests me most">
        <ul className="max-w-prose space-y-5">
          {domains.map((domain) => (
            <li key={domain.name}>
              <h3 className="text-xl font-bold">{domain.name}</h3>
              <p className="text-gray-300">{domain.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-prose">
          I&apos;m confident that at least one of these will be my field in my
          career, and I&apos;ll give it everything I have.
        </p>
      </Panel>

      <Panel title="What I want to build">
        <p className="max-w-prose">
          I want to build things that are useful, interesting, and worth being proud of. 
          I&apos;m particularly drawn to projects that challenge me to explore unfamiliar technologies, connect 
          different areas of computer science, and turn an idea into something of value.
          
          I believe the best way to learn is to build, experiment, make mistakes, and understand why 
          things work the way they do. You can see some of my &quot;experiments&quot; in my {" "}
          <Link
            href="/projects"
            className="font-bold underline underline-offset-4 hover:text-gray-300"
          >
            projects
          </Link>
          .
        </p>
      </Panel>
    </Layout>
  );
}