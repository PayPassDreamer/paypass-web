import { useTranslation } from 'react-i18next';
import { useState, useRef } from 'react'; // Removed useEffect

export const AppShowcase = () => {
    const { t } = useTranslation();
    const scrollRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    // Removed isHovered state

    const items = [1, 2, 3, 4, 5];

    const scrollTo = (index: number) => {
        if (!scrollRef.current) return;
        const child = scrollRef.current.children[index] as HTMLElement;
        if (child) {
            child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            setActiveIndex(index);
        }
    };

    const handleScroll = () => {
        if (!scrollRef.current) return;
        const container = scrollRef.current;
        const scrollPosition = container.scrollLeft;
        const child = container.children[0] as HTMLElement;
        if (!child) return;

        // 16px matches the gap-4 spacing
        const childWidth = child.offsetWidth + 16;
        const newIndex = Math.round(scrollPosition / childWidth);

        if (newIndex !== activeIndex && newIndex >= 0 && newIndex < items.length) {
            setActiveIndex(newIndex);
        }
    };

    // Removed the entire useEffect auto-scroll block

    return (
        <section className="px-gutter py-section-gap overflow-hidden bg-surface-deep" id="app-experience">
            <div className="max-w-container-max mx-auto">
                <div className="text-center mb-16 reveal-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-label-caps font-label-caps text-neon-purple uppercase tracking-widest mb-6">
                        The App Experience
                    </div>
                    <h2 className="font-headline-lg text-headline-lg md:text-headline-lg font-bold mb-4">Experience the App</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Modern, intuitive, and built for performance.</p>
                </div>

                {/* Removed onMouseEnter, onMouseLeave, onTouchStart, and onTouchEnd */}
                <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory scroll-smooth cursor-grab reveal-up px-4 group hide-scrollbar"
                >
                    {items.map((item, index) => (
                        <div key={item} className="flex-none w-[280px] md:w-[320px] snap-center">
                            <div className="relative rounded-[40px] overflow-hidden border-4 border-neon-cyan shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-surface-container-low aspect-[9/16]">
                                <img alt={`Paypass App Screen ${item}`} className="w-full h-full object-contain" src={`/screen${item}.png`} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Functional Dots Pagination remains unchanged */}
                <div className="flex justify-center gap-3 mt-8 reveal-up">
                    {items.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => scrollTo(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                activeIndex === index
                                    ? 'bg-neon-cyan w-8 shadow-[0_0_10px_rgba(34,211,238,0.5)]'
                                    : 'bg-surface-container-high w-2 hover:bg-border-subtle'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};