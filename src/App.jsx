import { useEffect, useState } from 'react'
import './App.css'
import { supabase } from './supabaseClient'
import featureGraphic from './assets/feature_graphic.png'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'

const compilageLogo = '/compilage_logo.svg'
const particleColors = ['#58a6ff', '#a371f7', '#f78166']

function seededParticleValue(index, offset) {
    const value = Math.sin((index + 1) * (offset + 11.37)) * 10000;
    return value - Math.floor(value);
}

// Particle Background Component
        function ParticleBackground() {
            const [isMobile, setIsMobile] = useState(false);

            useEffect(() => {
                const checkMobile = () => {
                    setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
                };
                
                checkMobile();
                window.addEventListener('resize', checkMobile);
                return () => window.removeEventListener('resize', checkMobile);
            }, []);

            const particleCount = isMobile ? 8 : 15;
            const particles = Array.from({ length: particleCount }, (_, i) => ({
                id: i,
                size: seededParticleValue(i, isMobile ? 1 : 2) * (isMobile ? 4 : 6) + 2,
                left: seededParticleValue(i, 3) * 100,
                delay: seededParticleValue(i, 4) * 20,
                duration: seededParticleValue(i, 5) * 15 + 15,
                color: particleColors[Math.floor(seededParticleValue(i, 6) * particleColors.length)]
            }));

            return (
                <>
                    {particles.map(p => (
                        <div
                            key={p.id}
                            className="particle"
                            style={{
                                width: `${p.size}px`,
                                height: `${p.size}px`,
                                left: `${p.left}%`,
                                backgroundColor: p.color,
                                borderRadius: '50%',
                                animationDelay: `${p.delay}s`,
                                animationDuration: `${p.duration}s`
                            }}
                        />
                    ))}
                </>
            );
        }

        // Navigation Component
        function Navigation({ activeSection, onNavigate }) {
            const [scrolled, setScrolled] = useState(false);
            const [mobileOpen, setMobileOpen] = useState(false);
            const [closing, setClosing] = useState(false);

            useEffect(() => {
                const handleScroll = () => setScrolled(window.scrollY > 50);
                window.addEventListener('scroll', handleScroll, { passive: true });
                return () => window.removeEventListener('scroll', handleScroll);
            }, []);

            const closeMenu = () => {
                setClosing(true);
                setTimeout(() => {
                    setMobileOpen(false);
                    setClosing(false);
                }, 280);
            };

            const navItems = [
                { label: 'Home', id: 'home', icon: 'fa-home' },
                { label: 'About', id: 'about', icon: 'fa-info-circle' },
                { label: 'Products', id: 'projects', icon: 'fa-box-open' },
                { label: 'Contact', id: 'contact', icon: 'fa-envelope' },
            ];

            return (
                <>
                    <nav className={`fixed top-0 w-full z-[10000] transition-all duration-300 ${
                        scrolled ? 'bg-[#0d1117]/95 backdrop-blur-lg shadow-xl' : 'bg-transparent'
                    }`}>
                        <div className="container-responsive py-3 md:py-4">
                            <div className="flex items-center justify-between">
                                <button 
                                    onClick={() => onNavigate('home')}
                                    className="flex items-center gap-2 md:gap-3 focus:outline-none"
                                    aria-label="Go to home"
                                >
                                    <img
                                        src={compilageLogo}
                                        alt="Compilage logo"
                                        className="brand-logo-small"
                                    />
                                    <span className="text-lg md:text-2xl font-bold gradient-text hidden sm:block">Compilage</span>
                                </button>

                                <div className="hidden md:flex items-center gap-2 lg:gap-6">
                                    {navItems.map(item => (
                                        <button
                                            key={item.id}
                                            onClick={() => onNavigate(item.id)}
                                            className={`nav-link ${activeSection === item.id ? 'text-blue-400 active' : 'text-gray-300 hover:text-white'}`}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                    <a
                                        href="https://github.com/compilage"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="glow-button px-4 lg:px-6 py-2 rounded-full text-white font-semibold text-sm lg:text-base flex items-center gap-2 ml-2"
                                    >
                                        <i className="fab fa-github text-base lg:text-lg"></i>
                                        <span className="hidden xl:inline">GitHub</span>
                                    </a>
                                </div>

                                <button
                                    className="md:hidden text-2xl text-gray-300 p-2 -mr-2 focus:outline-none"
                                    onClick={() => setMobileOpen(true)}
                                    aria-label="Open menu"
                                >
                                    <i className="fas fa-bars"></i>
                                </button>
                            </div>
                        </div>
                    </nav>

                    {mobileOpen && (
                        <>
                            <div 
                                className="mobile-menu-overlay md:hidden"
                                onClick={closeMenu}
                            />
                            <div className={`mobile-menu-panel md:hidden ${closing ? 'closing' : ''}`}>
                                <div className="flex items-center justify-between mb-8">
                                    <span className="text-xl font-bold gradient-text">Menu</span>
                                    <button
                                        onClick={closeMenu}
                                        className="text-2xl text-gray-400 p-2 -mr-2 focus:outline-none"
                                        aria-label="Close menu"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    {navItems.map(item => (
                                        <button
                                            key={item.id}
                                            onClick={() => {
                                                onNavigate(item.id);
                                                closeMenu();
                                            }}
                                            className={`w-full text-left px-4 py-4 rounded-xl text-lg font-medium transition-all ${
                                                activeSection === item.id
                                                    ? 'bg-blue-500/20 text-blue-400'
                                                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                            }`}
                                        >
                                            <i className={`fas ${item.icon} mr-3`}></i>
                                            {item.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="mt-8 space-y-4">
                                    <a
                                        href="https://github.com/compilage"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="glow-button w-full py-4 rounded-xl text-white font-semibold text-base flex items-center justify-center gap-3"
                                    >
                                        <i className="fab fa-github text-xl"></i>
                                        Visit GitHub
                                    </a>

                                    <div className="pt-6 border-t border-gray-700">
                                        <p className="text-xs text-gray-500 text-center">
                                            compilage.dev@gmail.com
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </>
            );
        }

        // Hero Section
        function HeroSection({ onNavigate }) {
            return (
                <section id="home" className="hero-section hero-bg relative">
                    <div className="container-responsive text-center">
                        <div className="floating-safe mb-6 md:mb-8 inline-block">
                            <div className="logo-container mx-auto">
                                <img
                                    src={compilageLogo}
                                    alt="Compilage logo"
                                    className="logo-container-img"
                                />
                            </div>
                        </div>

                        <h1 className="hero-title font-extrabold mb-4 md:mb-6 px-2">
                            <span className="gradient-text">Compilage</span>
                        </h1>

                        <div className="hero-subtitle text-gray-300 mb-6 md:mb-8 px-4 max-w-2xl mx-auto">
                            <span className="typing-effect">Building apps, tools, and software products.</span>
                        </div>

                        <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-10 md:mb-12 leading-relaxed px-4">
                            An innovative technology organization based in India, dedicated to creating 
                            powerful software solutions.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4 max-w-md mx-auto sm:max-w-none">
                            <button
                                onClick={() => onNavigate('projects')}
                                className="glow-button w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-full text-white font-semibold text-base md:text-lg flex items-center justify-center gap-2"
                            >
                                <i className="fas fa-lock"></i>
                                View Products
                            </button>
                            <button
                                onClick={() => onNavigate('contact')}
                                className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 rounded-full border-2 border-blue-500 text-blue-400 font-semibold text-base md:text-lg hover:bg-blue-500/10 transition-all flex items-center justify-center gap-2"
                            >
                                <i className="fas fa-envelope"></i>
                                Contact Us
                            </button>
                        </div>

                        <div className="mt-12 md:mt-16 scroll-indicator">
                            <i className="fas fa-chevron-down text-2xl md:text-3xl text-blue-400"></i>
                        </div>
                    </div>
                </section>
            );
        }

        // About Section
        function AboutSection() {
            return (
                <section id="about" className="section-padding relative z-10">
                    <div className="container-responsive">
                        <div className="text-center mb-10 md:mb-16">
                            <h2 className="section-title font-bold mb-4 px-2">
                                About <span className="gradient-text">Compilage</span>
                            </h2>
                            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
                                Empowering developers with innovative software solutions
                            </p>
                        </div>

                        <div className="responsive-grid-3 mb-10 md:mb-16">
                            <div className="glass-card rounded-2xl p-6 md:p-8 text-center">
                                <div className="feature-icon bg-blue-500/20 text-blue-400 mx-auto mb-3 md:mb-4">
                                    <i className="fas fa-map-marker-alt"></i>
                                </div>
                                <h3 className="card-title font-bold mb-2">Based in India</h3>
                                <p className="text-sm md:text-base text-gray-400">Building global solutions from the heart of innovation</p>
                            </div>

                            <div className="glass-card rounded-2xl p-6 md:p-8 text-center">
                                <div className="feature-icon bg-purple-500/20 text-purple-400 mx-auto mb-3 md:mb-4">
                                    <i className="fas fa-code"></i>
                                </div>
                                <h3 className="card-title font-bold mb-2">Apps & Tools</h3>
                                <p className="text-sm md:text-base text-gray-400">Creating powerful applications and developer utilities</p>
                            </div>

                            <div className="glass-card rounded-2xl p-6 md:p-8 text-center">
                                <div className="feature-icon bg-orange-500/20 text-orange-400 mx-auto mb-3 md:mb-4">
                                    <i className="fas fa-shield-alt"></i>
                                </div>
                                <h3 className="card-title font-bold mb-2">Quality Focused</h3>
                                <p className="text-sm md:text-base text-gray-400">Committed to excellence in every product we build</p>
                            </div>
                        </div>

                        <div className="glass-card rounded-2xl p-6 md:p-8 lg:p-12">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 gradient-text">Our Mission</h3>
                                    <p className="text-gray-300 leading-relaxed mb-4 text-base md:text-lg">
                                        At Compilage, we're passionate about building software that makes a difference. 
                                        Our focus is on creating intuitive applications, robust developer tools, and 
                                        innovative software products that solve real-world problems.
                                    </p>
                                    <p className="text-gray-300 leading-relaxed mb-6 text-base md:text-lg">
                                        Based in India, we bring together technical expertise and creative thinking to 
                                        deliver solutions that empower developers and businesses worldwide.
                                    </p>
                                    
                                    <div className="flex flex-wrap gap-2 md:gap-3">
                                        <span className="px-3 md:px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-xs md:text-sm font-medium">
                                            Mobile Development
                                        </span>
                                        <span className="px-3 md:px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-xs md:text-sm font-medium">
                                            Kotlin
                                        </span>
                                        <span className="px-3 md:px-4 py-2 bg-green-500/20 text-green-300 rounded-full text-xs md:text-sm font-medium">
                                            Security
                                        </span>
                                        <span className="px-3 md:px-4 py-2 bg-orange-500/20 text-orange-300 rounded-full text-xs md:text-sm font-medium">
                                            Offline-First
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3 md:space-y-4">
                                    <div className="glass-card rounded-xl p-4 md:p-6">
                                        <div className="flex items-center gap-3 mb-2">
                                            <i className="fas fa-globe text-blue-400 text-lg md:text-xl"></i>
                                            <span className="font-semibold text-base md:text-lg">Website</span>
                                        </div>
                                        <a href="https://compilage.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm md:text-base break-all">
                                            https://compilage.com
                                        </a>
                                    </div>

                                    <div className="glass-card rounded-xl p-4 md:p-6">
                                        <div className="flex items-center gap-3 mb-2">
                                            <i className="fas fa-envelope text-purple-400 text-lg md:text-xl"></i>
                                            <span className="font-semibold text-base md:text-lg">Email</span>
                                        </div>
                                        <a href="mailto:compilage.dev@gmail.com" className="text-purple-400 hover:text-purple-300 text-sm md:text-base break-all">
                                            compilage.dev@gmail.com
                                        </a>
                                    </div>

                                    <div className="glass-card rounded-xl p-4 md:p-6">
                                        <div className="flex items-center gap-3 mb-2">
                                            <i className="fab fa-github text-gray-300 text-lg md:text-xl"></i>
                                            <span className="font-semibold text-base md:text-lg">GitHub</span>
                                        </div>
                                        <a href="https://github.com/compilage" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white text-sm md:text-base break-all">
                                            github.com/compilage
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        // Projects Section - UPDATED with new images and title
        function ProjectsSection() {
            return (
                <section id="projects" className="section-padding relative z-10">
                    <div className="container-responsive">
                        <div className="text-center mb-10 md:mb-16">
                            <h2 className="section-title font-bold mb-4 px-2">
                                Our <span className="gradient-text">Products</span>
                            </h2>
                            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
                                Secure and innovative mobile solutions built with modern technology
                            </p>
                        </div>

                        {/* Main Repository Card */}
                        <div className="repo-card glass-card rounded-2xl p-6 md:p-8 lg:p-10 mb-6 md:mb-8">
                            {/* Header Section */}
                            <div className="product-header">
                                <div className="product-identity">
                                    {/* Project Icon - Using uploaded icon.png */}
                                    <div className="project-icon-container">
                                        <img 
                                            src="https://z-cdn-media.chatglm.cn/files/ff982b13-79c5-4cf7-be98-c99b5075e5fb.png?auth_key=1884783853-97f7f6f07e514fa1a55cd44764bae70a-0-bf75dca6aa77dbd328d42a085f25810d"
                                            alt="Byte Password Manager Icon"
                                            className="project-icon-img"
                                        />
                                    </div>

                                    {/* Title and Badges */}
                                    <div className="product-copy">
                                        <h3 className="text-3xl md:text-4xl font-bold mb-2 text-white">
                                            Byte Password Manager
                                        </h3>
                                        
                                        <p className="repo-name-subtitle mb-4 inline-block">
                                            compilage/byte-password-manager
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-2 md:gap-3">
                                            <span className="badge-private">
                                                <i className="fas fa-lock"></i>
                                                Private
                                            </span>
                                            <span className="badge-offline">
                                                <i className="fas fa-wifi-slash"></i>
                                                Offline
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <a
                                    href="https://github.com/compilage/byte-password-manager"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="github-cta"
                                >
                                    <i className="fab fa-github"></i>
                                    <span>View on GitHub</span>
                                    <i className="fas fa-external-link-alt text-xs"></i>
                                </a>
                            </div>

                            {/* Feature Graphic */}
                            <div className="feature-graphic-container product-feature-graphic">
                                <img 
                                    src={featureGraphic}
                                    alt="Byte Password Manager - Store Passwords, Cards & Notes Securely"
                                    className="feature-graphic-img"
                                />
                            </div>

                            {/* Description */}
                            <div className="product-about-panel mb-8 p-5 md:p-6 bg-[#0d1117]/50 rounded-xl border-l-4 border-purple-500">
                                <h4 className="text-lg md:text-xl font-bold mb-3 gradient-text flex items-center gap-2">
                                    <i className="fas fa-mobile-alt"></i>
                                    About This Project
                                </h4>
                                <p className="text-gray-300 leading-relaxed text-sm md:text-lg mb-3">
                                    <strong className="text-green-400">Byte Password Manager</strong> is a secure, 
                                    <span className="text-green-400 font-semibold"> fully offline</span> mobile application 
                                    built with <span className="text-purple-400 font-semibold">Kotlin</span>. It provides enterprise-grade password management 
                                    while ensuring complete privacy by storing <span className="text-cyan-400 font-semibold">all data locally on your device</span>.
                                </p>
                                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                                    Your passwords never leave your device - no cloud servers, no internet connection required. 
                                    Complete control over your sensitive data with military-grade local encryption.
                                </p>
                            </div>

                            {/* Technology Stack */}
                            <div className="mb-8">
                                <h4 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
                                    <i className="fas fa-code text-blue-400"></i>
                                    Technology Stack
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                                    <div className="tech-badge kotlin-gradient text-white">
                                        <i className="fab fa-kotlin text-xl md:text-2xl"></i>
                                        <div>
                                            <div className="font-bold text-sm md:text-base">Kotlin</div>
                                            <div className="text-xs opacity-80">Primary Language</div>
                                        </div>
                                    </div>
                                    
                                    <div className="tech-badge android-gradient text-gray-900">
                                        <i className="fab fa-android text-xl md:text-2xl"></i>
                                        <div>
                                            <div className="font-bold text-sm md:text-base">Android Native</div>
                                            <div className="text-xs opacity-70">Platform</div>
                                        </div>
                                    </div>
                                    
                                    <div className="tech-badge bg-gradient-to-r from-slate-600 to-slate-700 text-white sm:col-span-2 lg:col-span-1">
                                        <i className="fas fa-database text-xl md:text-2xl"></i>
                                        <div>
                                            <div className="font-bold text-sm md:text-base">Local Storage</div>
                                            <div className="text-xs opacity-80">SQLite / Room</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Platform Support */}
                            <div className="mb-8">
                                <h4 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
                                    <i className="fas fa-mobile-alt text-green-400"></i>
                                    Platform Support
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                    {/* Android Card */}
                                    <div className="platform-card available glass-card rounded-xl p-5 md:p-6 border-2 border-green-500/30">
                                        <div className="flex items-center justify-between mb-3 md:mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                                                    <i className="fab fa-android text-2xl md:text-3xl text-green-400"></i>
                                                </div>
                                                <div>
                                                    <h5 className="text-lg md:text-xl font-bold text-green-400">Android</h5>
                                                    <span className="text-xs text-green-400 font-semibold uppercase tracking-wide">
                                                        <i className="fas fa-check mr-1"></i>
                                                        Available Now
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="space-y-2 text-sm text-gray-300">
                                            <li className="feature-grid-item">Fully functional & released</li>
                                            <li className="feature-grid-item">Optimized for Android devices</li>
                                            <li className="feature-grid-item">Material Design UI</li>
                                            <li className="feature-grid-item">Biometric authentication support</li>
                                        </ul>
                                    </div>

                                    {/* iOS Card */}
                                    <div className="platform-card development glass-card rounded-xl p-5 md:p-6 border-2 border-orange-500/30">
                                        <div className="flex items-center justify-between mb-3 md:mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                                                    <i className="fab fa-apple text-2xl md:text-3xl text-orange-400"></i>
                                                </div>
                                                <div>
                                                    <h5 className="text-lg md:text-xl font-bold text-orange-400">iOS</h5>
                                                    <span className="ios-dev-badge">In Development</span>
                                                </div>
                                            </div>
                                        </div>
                                        <ul className="space-y-2 text-sm text-gray-300">
                                            <li className="feature-grid-item opacity-50">Currently under development</li>
                                            <li className="feature-grid-item opacity-50">Coming soon</li>
                                            <li className="feature-grid-item opacity-50">SwiftUI implementation planned</li>
                                            <li className="feature-grid-item opacity-50">Cross-platform parity goal</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Key Features Grid */}
                            <div className="mb-8">
                                <h4 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
                                    <i className="fas fa-star text-yellow-400"></i>
                                    Key Features
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                                    <div className="glass-card rounded-xl p-4 md:p-5">
                                        <div className="w-11 h-11 md:w-12 md:h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-2 md:mb-3">
                                            <i className="fas fa-wifi-slash text-green-400 text-lg md:text-xl"></i>
                                        </div>
                                        <h5 className="font-bold mb-1 md:mb-2 text-green-400 text-base md:text-lg">100% Offline</h5>
                                        <p className="text-xs md:text-sm text-gray-400">No internet connection required.</p>
                                    </div>

                                    <div className="glass-card rounded-xl p-4 md:p-5">
                                        <div className="w-11 h-11 md:w-12 md:h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-2 md:mb-3">
                                            <i className="fas fa-shield-alt text-blue-400 text-lg md:text-xl"></i>
                                        </div>
                                        <h5 className="font-bold mb-1 md:mb-2 text-blue-400 text-base md:text-lg">Local Storage</h5>
                                        <p className="text-xs md:text-sm text-gray-400">All data stored securely on device.</p>
                                    </div>

                                    <div className="glass-card rounded-xl p-4 md:p-5">
                                        <div className="w-11 h-11 md:w-12 md:h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-2 md:mb-3">
                                            <i className="fas fa-lock text-purple-400 text-lg md:text-xl"></i>
                                        </div>
                                        <h5 className="font-bold mb-1 md:mb-2 text-purple-400 text-base md:text-lg">AES Encryption</h5>
                                        <p className="text-xs md:text-sm text-gray-400">Military-grade encryption.</p>
                                    </div>

                                    <div className="glass-card rounded-xl p-4 md:p-5">
                                        <div className="w-11 h-11 md:w-12 md:h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-2 md:mb-3">
                                            <i className="fas fa-fingerprint text-cyan-400 text-lg md:text-xl"></i>
                                        </div>
                                        <h5 className="font-bold mb-1 md:mb-2 text-cyan-400 text-base md:text-lg">Biometric Auth</h5>
                                        <p className="text-xs md:text-sm text-gray-400">Fingerprint & face unlock.</p>
                                    </div>

                                    <div className="glass-card rounded-xl p-4 md:p-5">
                                        <div className="w-11 h-11 md:w-12 md:h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center mb-2 md:mb-3">
                                            <i className="fas fa-bolt text-yellow-400 text-lg md:text-xl"></i>
                                        </div>
                                        <h5 className="font-bold mb-1 md:mb-2 text-yellow-400 text-base md:text-lg">Fast & Light</h5>
                                        <p className="text-xs md:text-sm text-gray-400">Optimized performance.</p>
                                    </div>

                                    <div className="glass-card rounded-xl p-4 md:p-5">
                                        <div className="w-11 h-11 md:w-12 md:h-12 rounded-lg bg-pink-500/20 flex items-center justify-center mb-2 md:mb-3">
                                            <i className="fas fa-user-shield text-pink-400 text-lg md:text-xl"></i>
                                        </div>
                                        <h5 className="font-bold mb-1 md:mb-2 text-pink-400 text-base md:text-lg">Privacy First</h5>
                                        <p className="text-xs md:text-sm text-gray-400">Zero data collection.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Data Security Info Box */}
                            <div className="p-5 md:p-6 bg-gradient-to-r from-green-900/20 to-blue-900/20 rounded-xl border border-green-500/30">
                                <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4">
                                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                                        <i className="fas fa-database text-green-400 text-xl md:text-2xl"></i>
                                    </div>
                                    <div className="flex-1">
                                        <h5 className="text-lg md:text-xl font-bold mb-2 text-green-400">
                                            <i className="fas fa-check-circle mr-2"></i>
                                            Your Data Stays On Your Device
                                        </h5>
                                        <p className="text-gray-300 leading-relaxed mb-3 text-sm md:text-base">
                                            Byte Password Manager is designed with a <strong className="text-green-400">privacy-first approach</strong>. 
                                            All your passwords are stored <strong className="text-cyan-400">locally on your device</strong>.
                                        </p>
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-sm text-gray-300">
                                            <li className="flex items-center gap-2">
                                                <i className="fas fa-check text-green-400 flex-shrink-0"></i>
                                                No cloud synchronization
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <i className="fas fa-check text-green-400 flex-shrink-0"></i>
                                                No server-side storage
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <i className="fas fa-check text-green-400 flex-shrink-0"></i>
                                                No internet permission required
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <i className="fas fa-check text-green-400 flex-shrink-0"></i>
                                                You own your data completely
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="glass-card rounded-2xl p-5 md:p-8 border-l-4 border-blue-500">
                            <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4">
                                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                    <i className="fas fa-info-circle text-blue-400 text-lg md:text-xl"></i>
                                </div>
                                <div>
                                    <h4 className="text-lg md:text-xl font-bold mb-2 flex items-center gap-2">
                                        <i className="fas fa-lock"></i>
                                        Private Repository Notice
                                    </h4>
                                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                                        This project is maintained as a <strong className="text-red-400">private repository</strong> to protect 
                                        the source code during active development. For collaboration inquiries, please contact us.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        // Contact Section
        function ContactSection() {
            const [formData, setFormData] = useState({
                name: '',
                email: '',
                message: ''
            });
            const [submitting, setSubmitting] = useState(false);
            const [submitted, setSubmitted] = useState(false);
            const [submitError, setSubmitError] = useState(null);

            const handleSubmit = async (e) => {
                e.preventDefault();
                setSubmitting(true);
                setSubmitError(null);
                
                if (supabase) {
                    try {
                        const { error } = await supabase
                            .from('enquiries')
                            .insert([
                                { name: formData.name, email: formData.email, message: formData.message }
                            ]);
                        
                        if (error) throw error;
                        
                        setSubmitting(false);
                        setSubmitted(true);
                        setFormData({ name: '', email: '', message: '' });
                        setTimeout(() => setSubmitted(false), 3000);
                    } catch (err) {
                        console.error('Error saving enquiry:', err);
                        setSubmitError(err.message || 'Failed to submit enquiry. Please try again.');
                        setSubmitting(false);
                    }
                } else {
                    // Fallback mock submission when Supabase keys are not set
                    setTimeout(() => {
                        setSubmitting(false);
                        setSubmitted(true);
                        setFormData({ name: '', email: '', message: '' });
                        setTimeout(() => setSubmitted(false), 3000);
                    }, 1500);
                }
            };

            return (
                <section id="contact" className="section-padding relative z-10">
                    <div className="container-responsive">
                        <div className="text-center mb-10 md:mb-16">
                            <h2 className="section-title font-bold mb-4 px-2">
                                Get In <span className="gradient-text">Touch</span>
                            </h2>
                            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
                                Interested in our work? We'd love to hear from you!
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                            {/* Contact Form */}
                            <div className="glass-card rounded-2xl p-6 md:p-8 order-2 lg:order-1">
                                <h3 className="text-xl md:text-2xl font-bold mb-6">Send us a message</h3>
                                
                                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl bg-[#0d1117] border border-gray-700 text-white placeholder-gray-500 transition-all text-base"
                                            placeholder="Your name"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            className="w-full px-4 py-3 rounded-xl bg-[#0d1117] border border-gray-700 text-white placeholder-gray-500 transition-all text-base"
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) => setFormData({...formData, message: e.target.value})}
                                            rows="5"
                                            className="w-full px-4 py-3 rounded-xl bg-[#0d1117] border border-gray-700 text-white placeholder-gray-500 transition-all resize-none text-base"
                                            placeholder="Tell us about your project..."
                                            required
                                        ></textarea>
                                    </div>

                                    {submitError && (
                                        <div className="text-red-400 text-sm bg-red-950/30 border border-red-900/50 rounded-xl p-3 flex items-center gap-2">
                                            <i className="fas fa-exclamation-circle"></i>
                                            <span>{submitError}</span>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full glow-button py-3 md:py-4 rounded-xl text-white font-semibold text-base md:text-lg flex items-center justify-center gap-2 disabled:opacity-70"
                                    >
                                        {submitting ? (
                                            <>
                                                <i className="fas fa-spinner fa-spin"></i>
                                                Sending...
                                            </>
                                        ) : submitted ? (
                                            <>
                                                <i className="fas fa-check"></i>
                                                Message Sent!
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-paper-plane"></i>
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>

                            {/* Contact Info */}
                            <div className="space-y-4 md:space-y-6 order-1 lg:order-2">
                                <div className="glass-card rounded-2xl p-6 md:p-8">
                                    <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Contact Information</h3>
                                    
                                    <div className="space-y-4 md:space-y-6">
                                        <div className="flex items-start gap-3 md:gap-4">
                                            <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                                <i className="fas fa-envelope text-blue-400 text-lg md:text-xl"></i>
                                            </div>
                                            <div>
                                                <div className="font-semibold mb-1 text-base md:text-lg">Email</div>
                                                <a href="mailto:compilage.dev@gmail.com" className="text-blue-400 hover:text-blue-300 text-sm md:text-base break-all">
                                                    compilage.dev@gmail.com
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 md:gap-4">
                                            <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                                <i className="fas fa-globe text-purple-400 text-lg md:text-xl"></i>
                                            </div>
                                            <div>
                                                <div className="font-semibold mb-1 text-base md:text-lg">Website</div>
                                                <a href="https://compilage.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 text-sm md:text-base break-all">
                                                    https://compilage.com
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 md:gap-4">
                                            <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gray-500/20 flex items-center justify-center flex-shrink-0">
                                                <i className="fab fa-github text-gray-300 text-lg md:text-xl"></i>
                                            </div>
                                            <div>
                                                <div className="font-semibold mb-1 text-base md:text-lg">GitHub</div>
                                                <a href="https://github.com/compilage" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white text-sm md:text-base break-all">
                                                    github.com/compilage
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 md:gap-4">
                                            <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                                                <i className="fas fa-map-marker-alt text-green-400 text-lg md:text-xl"></i>
                                            </div>
                                            <div>
                                                <div className="font-semibold mb-1 text-base md:text-lg">Location</div>
                                                <div className="text-gray-300 text-sm md:text-base">India</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass-card rounded-2xl p-6 md:p-8">
                                    <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">What We Build</h3>
                                    <ul className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-300">
                                        <li className="flex items-center gap-2 md:gap-3">
                                            <i className="fas fa-check-circle text-green-400 flex-shrink-0"></i>
                                            Mobile Applications (Kotlin)
                                        </li>
                                        <li className="flex items-center gap-2 md:gap-3">
                                            <i className="fas fa-check-circle text-green-400 flex-shrink-0"></i>
                                            Android & iOS Development
                                        </li>
                                        <li className="flex items-center gap-2 md:gap-3">
                                            <i className="fas fa-check-circle text-green-400 flex-shrink-0"></i>
                                            Offline-First Solutions
                                        </li>
                                        <li className="flex items-center gap-2 md:gap-3">
                                            <i className="fas fa-check-circle text-green-400 flex-shrink-0"></i>
                                            Security-Focused Products
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            );
        }

        // Footer Component
        function Footer() {
            return (
                <footer className="py-10 md:py-12 border-t border-gray-800 mt-16 md:mt-20 relative z-10">
                    <div className="container-responsive">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8">
                            <div className="col-span-2 md:col-span-1">
                                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                                    <img
                                        src={compilageLogo}
                                        alt="Compilage logo"
                                        className="brand-logo-small"
                                    />
                                    <span className="text-lg md:text-xl font-bold gradient-text">Compilage</span>
                                </div>
                                <p className="text-gray-400 text-xs md:text-sm">
                                    Building apps, tools, and software products from India.
                                </p>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">Organization</h4>
                                <ul className="space-y-2 text-xs md:text-sm text-gray-400">
                                    <li><a href="#about" className="hover:text-blue-400 transition-colors">About</a></li>
                                    <li><a href="#projects" className="hover:text-blue-400 transition-colors">Products</a></li>
                                    <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">Resources</h4>
                                <ul className="space-y-2 text-xs md:text-sm text-gray-400">
                                    <li><a href="https://compilage.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors break-all">Website</a></li>
                                    <li><a href="https://github.com/compilage" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a></li>
                                    <li><a href="mailto:compilage.dev@gmail.com" className="hover:text-blue-400 transition-colors">Email</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-3 md:mb-4 text-sm md:text-base">Connect</h4>
                                <div className="flex gap-2 md:gap-3">
                                    <a href="https://github.com/compilage" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-10 md:h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors" aria-label="GitHub">
                                        <i className="fab fa-github text-lg md:text-xl"></i>
                                    </a>
                                    <a href="https://compilage.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-10 md:h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors" aria-label="Website">
                                        <i className="fas fa-globe text-lg md:text-xl"></i>
                                    </a>
                                    <a href="mailto:compilage.dev@gmail.com" className="w-10 h-10 md:w-10 md:h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors" aria-label="Email">
                                        <i className="fas fa-envelope text-lg md:text-xl"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 md:pt-8 border-t border-gray-800 text-center text-gray-500 text-xs md:text-sm space-y-1 md:space-y-2">
                            <p>&copy; 2024 Compilage Organization. All rights reserved.</p>
                            <p>Based in India &bull; Building the future of software</p>
                        </div>
                    </div>
                </footer>
            );
        }

        // Main App Component
        function App() {
            const [activeSection, setActiveSection] = useState('home');

            const handleNavigate = (sectionId) => {
                const element = document.getElementById(sectionId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                    setActiveSection(sectionId);
                    
                    if (window.innerWidth < 768) {
                        // Menu will be closed by Navigation component
                    }
                }
            };

            useEffect(() => {
                const handleScroll = () => {
                    const sections = ['home', 'about', 'projects', 'contact'];
                    const scrollPosition = window.scrollY + 100;

                    for (const section of sections) {
                        const element = document.getElementById(section);
                        if (element) {
                            const offsetTop = element.offsetTop;
                            const offsetHeight = element.offsetHeight;
                            
                            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                                setActiveSection(section);
                                break;
                            }
                        }
                    }
                };

                window.addEventListener('scroll', handleScroll, { passive: true });
                return () => window.removeEventListener('scroll', handleScroll);
            }, []);

            return (
                <div className="relative min-h-screen">
                    <ParticleBackground />
                    <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
                    <HeroSection onNavigate={handleNavigate} />
                    <AboutSection />
                    <ProjectsSection />
                    <ContactSection />
                    <Footer />
                    <Analytics />
                    <SpeedInsights />
                </div>
            );
        }

export default App
