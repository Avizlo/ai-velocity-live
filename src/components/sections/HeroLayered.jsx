import Link from 'next/link';
import { getImageProps } from 'next/image';
import { HERO_PH_DESKTOP, HERO_PH_MOBILE } from '@/lib/heroPlaceholders';

// Layered hero (2026-12-14). One Nano Banana 3 photo split into two pixel-aligned layers:
// a background plate (model removed, scene filled) and an RGBA cutout of the model.
// The H1 is real HTML text sitting between them, so the model can pass in front of it.
// Motion is pure CSS (scroll-driven animations, transform/opacity only, compositor thread):
// no JavaScript, and nothing starts hidden, so LCP and AI crawlers see the full hero at once.
// Browsers without animation-timeline, and reduced-motion users, get the static composition.
// Art direction: 16:9 layers from 768px up, 9:16 layers on phones.

function layer(desktopSrc, mobileSrc, alt, priority) {
    const common = { alt, sizes: '100vw' };
    const { props: { srcSet: desktop } } = getImageProps({ ...common, src: desktopSrc, width: 2560, height: 1440 });
    const { props: { srcSet: mobile, ...rest } } = getImageProps({
        ...common, src: mobileSrc, width: 1080, height: 1920,
        loading: 'eager',
        ...(priority ? { fetchPriority: 'high' } : {}),
    });
    return { desktop, mobile, rest };
}

export const HeroLayered = () => {
    const plate = layer('/images/hero-desk-plate.webp', '/images/hero-mob-plate.webp', '', true);
    const model = layer(
        '/images/hero-desk-subject.webp',
        '/images/hero-mob-subject.webp',
        'Avizlo model in a blue AVIZLO t-shirt in a Nordic mountain valley at dusk',
        false,
    );

    return (
        <section
            data-nav-theme="dark"
            className="hero-layered relative h-[100svh] min-h-[560px] max-h-[1100px] overflow-hidden bg-charcoal"
            style={{ '--hero-ph-d': `url(${HERO_PH_DESKTOP})`, '--hero-ph-m': `url(${HERO_PH_MOBILE})` }}
        >
            <picture>
                <source media="(min-width: 768px)" srcSet={plate.desktop} sizes="100vw" />
                <img {...plate.rest} srcSet={plate.mobile} className="hero-layer hero-plate" />
            </picture>

            <div className="hero-layer hero-title-wrap">
                <h1 className="hero-title font-serif italic tracking-tight leading-[0.86]">
                    <span
                        className="block font-light"
                        style={{ WebkitTextStroke: '2px #c0e9cb', WebkitTextFillColor: 'transparent' }}
                    >
                        Agentic
                    </span>
                    <span className="block font-bold text-electric-mint">Commerce.</span>
                </h1>
            </div>

            <picture>
                <source media="(min-width: 768px)" srcSet={model.desktop} sizes="100vw" />
                <img {...model.rest} srcSet={model.mobile} className="hero-layer hero-model" />
            </picture>

            {/* Bottom fade keeps the subtitle readable and blends into the next section */}
            <div className="absolute inset-x-0 bottom-0 h-[45%] md:h-[38%] z-[25] pointer-events-none bg-gradient-to-t from-charcoal via-charcoal/60 md:via-charcoal/40 to-transparent" aria-hidden="true" />

            <div className="hero-sub absolute z-30 left-0 right-0 px-6 mx-auto">
                <p className="max-w-md text-sm md:text-base text-white/90 font-mono leading-relaxed tracking-wide">
                    Agentic Commerce. Marketing. Payments. Discovery. Autonomous systems for the AI economy.
                </p>
                <Link
                    href="/news-insights"
                    className="mt-6 inline-flex items-center min-h-[44px] font-mono text-xs uppercase tracking-widest text-electric-mint border-b border-electric-mint/50 hover:text-white hover:border-white transition-colors"
                >
                    Read the latest analysis
                </Link>
            </div>
        </section>
    );
};
