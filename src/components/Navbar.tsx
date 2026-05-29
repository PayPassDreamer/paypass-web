import { useTranslation } from 'react-i18next';
import paypassLogo from '../assets/paypasslogo.svg';

export const Navbar = () => {
    const { t } = useTranslation();

    return (
        <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-border-subtle transition-transform duration-300">
            <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto">

                {/* Brand: Logo + Gradient Text */}
                <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <img
                        src={paypassLogo}
                        alt="Paypass Icon"
                        className="h-[50px] w-auto drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]"
                    />
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-stack-lg">
                    <a href="/" className="text-neon-cyan font-bold border-b-2 border-neon-cyan pb-1 text-body-md font-body-md transition-transform hover:scale-105 active:scale-95">
                        {t('nav.home')}
                    </a>

                    {/* Legal Dropdown Wrapper */}
                    <div className="relative group py-2">
                        <button className="flex items-center gap-1 text-on-surface-variant hover:text-on-surface transition-colors text-body-md font-body-md nav-link-underline pb-1">
                            {t('nav.legal')}
                            <span className="material-symbols-outlined text-[18px] group-hover:rotate-180 transition-transform duration-300">expand_more</span>
                        </button>

                        {/* Dropdown Menu */}
                        <div className="absolute left-0 top-full mt-1 w-56 rounded-xl glass-card border border-border-subtle opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 overflow-hidden flex flex-col shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
                            <a href="/terms" className="px-4 py-3 text-sm text-on-surface hover:text-neon-cyan hover:bg-white/5 transition-colors border-b border-border-subtle/50">
                                Terms and Conditions
                            </a>
                            <a href="/privacy" className="px-4 py-3 text-sm text-on-surface hover:text-neon-cyan hover:bg-white/5 transition-colors border-b border-border-subtle/50">
                                Privacy Policy
                            </a>
                            <a href="/disclaimers" className="px-4 py-3 text-sm text-on-surface hover:text-neon-cyan hover:bg-white/5 transition-colors">
                                Disclaimers
                            </a>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex md:hidden items-center">
                    <button className="text-on-surface p-2 hover:text-neon-cyan transition-colors">
                        <span className="material-symbols-outlined text-[28px]">menu</span>
                    </button>
                </div>

            </div>
        </nav>
    );
};