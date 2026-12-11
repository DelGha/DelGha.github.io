import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";

const nav = [
    { href: "/", label: "Menu" },
    { href: "/description", label: "About me" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
];

export default function Layout({ title, description, children }) {
    const { pathname } = useRouter();
    const fullTitle = title ? `${title} | Andrei Iobaj` : "Andrei Iobaj";

    return (
        <>
        <Head>
            <title>{fullTitle}</title>
            {description && <meta name="description" content={description} />}
            <meta property="og:title" content={fullTitle} />
            {description && (
            <meta property="og:description" content={description} />
            )}
        </Head>

        {/* Background video */}
        <div className="fixed inset-0 z-0 bg-black" aria-hidden="true">
            <video
            src="/video.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="fixed inset-0 z-10 overflow-y-auto overflow-x-hidden text-gray-100">
            <header className="sticky top-0 z-20 border-b border-white/20 bg-black/70 backdrop-blur-md">
            <nav
                aria-label="Main"
                className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-3 sm:px-6"
            >
                {nav.map((item) => {
                const active = pathname === item.href;
                return (
                    <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`border-b-2 pb-0.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                        active
                        ? "border-white text-white"
                        : "border-transparent text-gray-300 hover:text-white"
                    }`}
                    >
                    {item.label}
                    </Link>
                );
                })}
            </nav>
            </header>

            <motion.main
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mx-auto flex max-w-4xl flex-col gap-12 px-4 pb-24 pt-10 sm:px-6"
            >
            {children}
            </motion.main>
        </div>
        </>
    );
}