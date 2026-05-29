import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import the Landing Page sections
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { AppShowcase } from './components/AppShowcase';
import { Merchants } from './components/Merchants';
import { Security } from './components/Security';
import { Footer } from './components/Footer';

// Import the new Pages
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { Disclaimers } from './pages/Disclaimers';
import { About } from './pages/About';
import { TechSpecs } from './pages/TechSpecs'; // <-- ADD THIS IMPORT
import { useEffect } from 'react';

// We extract the landing page into its own component
const LandingPage = () => {
    // Your animation logic stays here!
    useEffect(() => {
        // Observer for reveal-up animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="bg-surface-deep text-on-surface font-body-md overflow-x-hidden">
            <Navbar />
            <main className="pt-24">
                <Hero />
                <Experience />
                <AppShowcase />
                <Merchants />
                <Security />
            </main>
            <Footer />
        </div>
    );
};

// The main App now handles the routing
function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* The main landing page */}
                <Route path="/" element={<LandingPage />} />

                {/* The legal and company pages */}
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/disclaimers" element={<Disclaimers />} />
                <Route path="/about" element={<About />} />
                <Route path="/tech-specs" element={<TechSpecs />} /> {/* <-- ADD THIS ROUTE */}
            </Routes>
        </BrowserRouter>
    );
}

export default App;