import styles from "../styles/Home.module.css";
import Link from "next/link";
import Head from "next/head";
import { links } from "../data/links";

// Colours, size, glow and column spacing come from `.buttons a` in
// Home.module.css. Only the vertical gap and the corners live here.
const buttonClass = "mb-4 rounded-lg";

function LobbyLink({ href, external = false, children }) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass}>
      {children}
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className={`z-10 ${styles["index-home"]}`}>
      <Head>
        <title>Andrei Iobaj</title>
        <meta
          name="description"
          content="Personal site of Andrei Iobaj, Computer Science student at the Technical University of Cluj-Napoca."
        />
      </Head>

      <div className={styles.videoWrapper}>
        <video
          src={"/video.mp4"}
          autoPlay
          muted
          loop
          playsInline
          className={styles.video}
        />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={styles.buttons}>
          <div className="flex flex-col items-center">
            <LobbyLink href={links.github} external>
              My GitHub
            </LobbyLink>
            <LobbyLink href={links.linkedin} external>
              LinkedIn
            </LobbyLink>
            <LobbyLink href={links.cv} external>
              My CV
            </LobbyLink>
          </div>
          <div className="flex flex-col items-center">
            <LobbyLink href="/description">About me</LobbyLink>
            <LobbyLink href="/projects">Projects</LobbyLink>
            <LobbyLink href="/contact">Contact</LobbyLink>
          </div>
        </div>
      </div>
    </div>
  );
}