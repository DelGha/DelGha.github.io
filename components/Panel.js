export default function Panel({ title, children, className = "" }) {
    return (
        <section className={`relative ${className}`}>
        <div
            aria-hidden="true"
            className="absolute inset-0 -skew-x-3 border-2 border-white/80 bg-black/70 backdrop-blur-md sm:-skew-x-6"
        />
        <div className="relative px-8 py-8 sm:px-14 sm:py-10">
            {title && (
            <h2 className="mb-5 text-3xl font-bold sm:text-4xl">{title}</h2>
            )}
            {children}
        </div>
        </section>
    );
    }