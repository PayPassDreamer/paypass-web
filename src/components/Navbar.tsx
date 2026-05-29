import { useState } from 'react';
import { useLocation } from 'react-router-dom'; // Import useLocation
import paypassLogo from '../assets/paypasslogo.svg';

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation(); // Get the current route location

    // Helper function to determine if a path is active
    const isActive = (path: string) => {
        return location.pathname === path;
    };

    // Helper function to check if any legal page is active
    const isLegalActive = () => {
        return ['/terms', '/privacy', '/disclaimers'].includes(location.pathname);
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-border-subtle transition-transform duration-300">
            <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto">

                {/* Brand: Logo */}
                <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <img
                        src={paypassLogo}
                        alt="Paypass Icon"
                        className="h-[50px] w-auto drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]"
                    />
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-stack-lg">
                    <a href="/" className={`pb-1 text-body-md font-body-md transition-transform hover:scale-105 active:scale-95 ${isActive('/') ? 'text-neon-cyan font-bold border-b-2 border-neon-cyan' : 'text-on-surface-variant hover:text-on-surface nav-link-underline'}`}>
                        Home
                    </a>

                    <a href="/about" className={`pb-1 text-body-md font-body-md transition-transform hover:scale-105 active:scale-95 ${isActive('/about') ? 'text-neon-cyan font-bold border-b-2 border-neon-cyan' : 'text-on-surface-variant hover:text-on-surface nav-link-underline'}`}>
                        About Us
                    </a>

                    <a href="/tech-specs" className={`pb-1 text-body-md font-body-md transition-transform hover:scale-105 active:scale-95 ${isActive('/tech-specs') ? 'text-neon-cyan font-bold border-b-2 border-neon-cyan' : 'text-on-surface-variant hover:text-on-surface nav-link-underline'}`}>
                        Technical Specs
                    </a>

                    {/* Legal Dropdown Wrapper */}
                    <div className="relative group py-2">
                        <button className={`flex items-center gap-1 text-body-md font-body-md pb-1 ${isLegalActive() ? 'text-neon-cyan font-bold border-b-2 border-neon-cyan' : 'text-on-surface-variant hover:text-on-surface nav-link-underline'}`}>
                            Legal
                            <span className="material-symbols-outlined text-[18px] group-hover:rotate-180 transition-transform duration-300">expand_more</span>
                        </button>

                        {/* Dropdown Menu */}
                        <div className="absolute left-0 top-full mt-1 w-56 rounded-xl glass-card border border-border-subtle opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 overflow-hidden flex flex-col shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
                            <a href="/terms" className={`px-4 py-3 text-sm transition-colors border-b border-border-subtle/50 hover:bg-white/5 ${isActive('/terms') ? 'text-neon-cyan font-bold' : 'text-on-surface hover:text-neon-cyan'}`}>
                                Terms and Conditions
                            </a>
                            <a href="/privacy" className={`px-4 py-3 text-sm transition-colors border-b border-border-subtle/50 hover:bg-white/5 ${isActive('/privacy') ? 'text-neon-cyan font-bold' : 'text-on-surface hover:text-neon-cyan'}`}>
                                Privacy Policy
                            </a>
                            <a href="/disclaimers" className={`px-4 py-3 text-sm transition-colors hover:bg-white/5 ${isActive('/disclaimers') ? 'text-neon-cyan font-bold' : 'text-on-surface hover:text-neon-cyan'}`}>
                                Disclaimers
                            </a>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex md:hidden items-center">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="text-on-surface p-2 hover:text-neon-cyan transition-colors"
                        aria-label="Toggle menu"
                    >
                        <span className="material-symbols-outlined text-[28px]">
                            {isMobileMenuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>

            </div>

            {/* Mobile Menu Dropdown Wrapper */}
            <div
                className={`md:hidden absolute top-full left-0 w-full bg-surface-deep/95 backdrop-blur-xl border-b border-border-subtle transition-all duration-300 overflow-hidden ${
                    isMobileMenuOpen ? 'max-h-[600px] opacity-100 shadow-[0_20px_50px_rgba(0,0,0,0.5)]' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="flex flex-col px-gutter py-6 gap-6">
                    <a href="/" onClick={() => setIsMobileMenuOpen(false)} className={`text-body-lg border-b border-border-subtle/30 pb-3 ${isActive('/') ? 'text-neon-cyan font-bold' : 'text-on-surface'}`}>
                        Home
                    </a>

                    <a href="/about" onClick={() => setIsMobileMenuOpen(false)} className={`text-body-lg border-b border-border-subtle/30 pb-3 ${isActive('/about') ? 'text-neon-cyan font-bold' : 'text-on-surface'}`}>
                        About Us
                    </a>

                    <a href="/tech-specs" onClick={() => setIsMobileMenuOpen(false)} className={`text-body-lg border-b border-border-subtle/30 pb-3 ${isActive('/tech-specs') ? 'text-neon-cyan font-bold' : 'text-on-surface'}`}>
                        Technical Specs
                    </a>

                    <div className="flex flex-col gap-3">
                        <span className={`text-body-lg mb-1 ${isLegalActive() ? 'text-neon-cyan font-bold' : 'text-on-surface font-bold'}`}>Legal</span>
                        <a href="/terms" onClick={() => setIsMobileMenuOpen(false)} className={`text-body-md pl-4 border-l-2 border-border-subtle/50 ${isActive('/terms') ? 'text-neon-cyan font-bold border-neon-cyan' : 'text-on-surface-variant hover:text-neon-cyan'}`}>
                            Terms and Conditions
                        </a>
                        <a href="/privacy" onClick={() => setIsMobileMenuOpen(false)} className={`text-body-md pl-4 border-l-2 border-border-subtle/50 ${isActive('/privacy') ? 'text-neon-cyan font-bold border-neon-cyan' : 'text-on-surface-variant hover:text-neon-cyan'}`}>
                            Privacy Policy
                        </a>
                        <a href="/disclaimers" onClick={() => setIsMobileMenuOpen(false)} className={`text-body-md pl-4 border-l-2 border-border-subtle/50 ${isActive('/disclaimers') ? 'text-neon-cyan font-bold border-neon-cyan' : 'text-on-surface-variant hover:text-neon-cyan'}`}>
                            Disclaimers
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};