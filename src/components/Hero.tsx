import { useTranslation } from 'react-i18next';
// 1. Import the SVG as a URL string
import paypassLogo from '../assets/paypasslogo.svg';

export const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="relative min-h-[921px] flex flex-col items-center justify-center px-gutter py-section-gap overflow-hidden">

            {/* Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-surface-deep via-surface to-[#140b2e] animate-gradient-xy">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-stack-lg">

                {/* 2. The Logo Injection (with float animation) */}
                <div className="w-full max-w-[440px] mx-auto mb-8 animate-float">
                    <img
                        src={paypassLogo}
                        alt="Paypass Logo"
                        className="w-full h-auto drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]"
                    />
                </div>

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-label-caps font-label-caps text-neon-cyan uppercase tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
                    {t('hero.badge')}
                </div>

                {/* Title */}
                <h1 className="font-display-hero text-display-hero md:text-[88px] leading-tight font-bold tracking-tighter text-on-surface">
                    {t('hero.title1')}<br/>
                    <span className="gradient-text">{t('hero.title2')}</span>
                </h1>

                {/* Subtitle */}
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                    {t('hero.subtitle')}
                </p>

            </div>
        </section>
    );
};