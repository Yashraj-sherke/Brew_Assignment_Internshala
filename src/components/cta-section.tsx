export function CtaSection() {
    return (
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
            <div className="cta-gradient overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-12 sm:py-20">
                <h2 className="mx-auto max-w-lg text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                    Ready to decode your next favorite film?
                </h2>
                <p className="mx-auto mt-4 max-w-md text-sm text-white/70 sm:text-base">
                    Join 10,000+ cinephiles and critics using AI to gain deeper
                    perspectives on global cinema.
                </p>
                <div className="mt-8">
                    <a
                        href="#"
                        className="inline-flex items-center rounded-full border-2 border-primary bg-primary px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 active:scale-95"
                    >
                        Create Free Account
                    </a>
                </div>
            </div>
        </section>
    );
}
