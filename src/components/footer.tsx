import { Film, Globe, Twitter, Share2 } from "lucide-react";
import Link from "next/link";

const FOOTER_LINKS = {
    Product: [
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "Changelog", href: "#" },
    ],
    Resources: [
        { label: "Documentation", href: "#" },
        { label: "API Reference", href: "#api" },
        { label: "Guides", href: "#" },
    ],
    Legal: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" },
    ],
};

export function Footer() {
    return (
        <footer className="border-t border-border/30 bg-background">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
                    {/* Brand column */}
                    <div className="col-span-2 md:col-span-2">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <Film className="h-4 w-4" />
                            </div>
                            <span className="text-lg font-bold tracking-tight">
                                Movie<span className="text-primary">Insight</span>
                            </span>
                        </Link>
                        <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                            Empowering movie lovers with data-driven insights and AI-powered
                            intelligence.
                        </p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(FOOTER_LINKS).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="mb-4 text-sm font-semibold">{category}</h4>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/30 pt-8 sm:flex-row">
                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} MovieInsight AI. All rights reserved.
                    </p>
                    <div className="flex items-center gap-3">
                        <SocialLink icon={<Globe className="h-4 w-4" />} href="#" label="Website" />
                        <SocialLink icon={<Twitter className="h-4 w-4" />} href="#" label="Twitter" />
                        <SocialLink icon={<Share2 className="h-4 w-4" />} href="#" label="Share" />
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({
    icon,
    href,
    label,
}: {
    icon: React.ReactNode;
    href: string;
    label: string;
}) {
    return (
        <a
            href={href}
            aria-label={label}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
        >
            {icon}
        </a>
    );
}
