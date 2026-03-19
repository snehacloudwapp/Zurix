import React from 'react'
import "../landingPage/LandingPage.css"
import CtaSection from '../../component/sections/ctaSection/CtaSection'
import InfoCard from '../../component/cards/InfoCard';
import HeroTitle from '../../component/ui/HeroTitle';
import HeroDescription from '../../component/ui/HeroDescription';
import Button from '../../component/ui/button/Button';
import SectionTitle from '../../component/ui/SectionTitle';
import SectionSubtitle from '../../component/ui/SectionSubtitle';
import FeatureCard from '../../component/cards/FeatureCard';
import useFreeTrial from '../../hooks/useFreeTrial';
const LandingPage = () => {

    const handleFreeTrial = useFreeTrial();
    const pagesFeaturesData = [
        {
            title: "Drag & Drop Builder",
            description:
                "Build pages effortlessly with our intuitive drag and drop interface. No coding skills required to create professional-looking pages.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                </svg>
            ),
        },
        {
            title: "Custom Branding",
            description:
                "Match your brand perfectly with custom colors, fonts, and styles. Upload your logo and create a cohesive brand experience.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
            ),
        },
        {
            title: "Mobile Optimized",
            description:
                "Every page looks perfect on any device. Automatic responsive design ensures your visitors have a great experience everywhere.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
            ),
        },
        {
            title: "Built-in Analytics",
            description:
                "Track page views, click rates, and visitor behavior. Understand what works and optimize for better conversions.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 20V10" />
                    <path d="M12 20V4" />
                    <path d="M6 20v-6" />
                </svg>
            ),
        },
        {
            title: "Custom Domains",
            description:
                "Use your own domain for a professional look. Connect any domain in minutes with our simple setup process.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            ),
        },
        {
            title: "Unlimited Links",
            description:
                "Add as many links as you need. Organize them into sections and prioritize what matters most to your audience.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
            ),
        },
    ];
    const useCases = [
        {
            title: "Content Creators",
            description:
                "Consolidate all your content links in one beautiful page. Share your latest videos, podcasts, and articles with your audience.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="23 7 16 12 23 17 23 7" />
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
            ),
        },
        {
            title: "Digital Marketers",
            description:
                "Create campaign-specific landing pages in minutes. Track performance and optimize for conversions with built-in analytics.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
            ),
        },
        {
            title: "E-Commerce Brands",
            description:
                "Showcase products and drive traffic to your store. Create shoppable pages that convert social followers into customers.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
            ),
        },
        {
            title: "Freelancers",
            description:
                "Create a professional online presence without building a full website. Showcase your services, portfolio, and contact info.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </svg>
            ),
        },
    ];


    return (
        <>
            {/* <!-- Hero Section --> */}
            <section className="pages-hero">
                <div className="container">
                    <div className="pages-hero-content">
                        <span className="pages-hero-eyebrow">
                            <svg width="18" height="18" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                strokeWidth="2"><rect x="3" y="3" width="18"
                                    height="18" rx="2" /><path d="M3 9h18" /><path
                                    d="M9 21V9" /></svg>
                            Landing Pages
                        </span>
                        <HeroTitle>Create stunning <span>landing
                            pages</span> in minutes</HeroTitle>
                        <HeroDescription>Build beautiful,
                            mobile-optimized landing pages and link-in-bio pages
                            without any coding. Drive engagement and convert
                            visitors into customers.</HeroDescription>

                        <div className="pages-hero-cta">
                            <Button variant="btn btn-primary btn-lg" label="Start Building for
                                Free" onClick={handleFreeTrial} />
                            <Button variant="btn btn-secondary btn-lg" label="View Templates" onClick={() => document.getElementById("templates").scrollIntoView({ "behavior": "smooth" })} />

                        </div>
                    </div>

                    <div className="page-builder-preview">
                        <div className="builder-header">
                            <div className="builder-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <div className="builder-url">Zurix.io/builder</div>
                        </div>
                        <div className="builder-content">
                            <div className="builder-sidebar">
                                <div className="sidebar-section">
                                    <div className="sidebar-label">Components</div>
                                    <div className="component-item">
                                        <svg viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><rect x="3" y="3"
                                                width="18" height="18"
                                                rx="2" /></svg>
                                        Header
                                    </div>
                                    <div className="component-item">
                                        <svg viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><line x1="8" y1="6"
                                                x2="21" y2="6" /><line x1="8"
                                                    y1="12" x2="21" y2="12" /><line
                                                x1="8" y1="18" x2="21"
                                                y2="18" /></svg>
                                        Link Button
                                    </div>
                                    <div className="component-item">
                                        <svg viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><rect x="3" y="3"
                                                width="18" height="18"
                                                rx="2" /><circle cx="8.5" cy="8.5"
                                                    r="1.5" /><path
                                                d="M21 15l-5-5L5 21" /></svg>
                                        Image
                                    </div>
                                    <div className="component-item">
                                        <svg viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path
                                                d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                                        Text Block
                                    </div>
                                </div>
                                <div className="sidebar-section">
                                    <div className="sidebar-label">Social</div>
                                    <div className="component-item">
                                        <svg viewBox="0 0 24 24"
                                            fill="currentColor"><path
                                                d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                                        Twitter
                                    </div>
                                </div>
                            </div>
                            <div className="builder-canvas">
                                <div className="canvas-preview">
                                    <h3>Your Brand</h3>
                                    <p>Creator • Influencer • Entrepreneur</p>
                                    <div className="canvas-links">
                                        <div className="canvas-link">
                                            🛒 Shop Now
                                            <svg width="16" height="16"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"><path
                                                    d="M5 12h14" /><path
                                                    d="M12 5l7 7-7 7" /></svg>
                                        </div>
                                        <div className="canvas-link">
                                            📺 Watch Latest Video
                                            <svg width="16" height="16"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"><path
                                                    d="M5 12h14" /><path
                                                    d="M12 5l7 7-7 7" /></svg>
                                        </div>
                                        <div className="canvas-link">
                                            📧 Subscribe to Newsletter
                                            <svg width="16" height="16"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"><path
                                                    d="M5 12h14" /><path
                                                    d="M12 5l7 7-7 7" /></svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Features Section --> */}
            <section className="pages-features">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Everything you need to build
                            engaging pages</SectionTitle>
                        <SectionSubtitle>Powerful features that help you
                            create, customize, and track your landing pages</SectionSubtitle>

                    </div>

                    <div className="pages-features-grid">
                        {pagesFeaturesData && pagesFeaturesData.map((item, index) => (
                            <InfoCard
                                key={index}
                                variant="pages-feature"
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>

                </div>
            </section>

            {/* <!-- Templates Section --> */}
            <section id="templates" className="main-templates-section">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Start with beautiful
                            templates</SectionTitle>
                        <SectionSubtitle>Choose from our collection of
                            professionally designed templates and customize them to
                            match your brand</SectionSubtitle>

                    </div>

                    <div className="main-templates-grid">
                        <div className="main-template-card">
                            <div className="template-preview style-1">
                                <svg width="48" height="48" viewBox="0 0 24 24"
                                    fill="white"><path
                                        d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle
                                        cx="9" cy="7" r="4" /><path
                                        d="M23 21v-2a4 4 0 0 0-3-3.87" /><path
                                        d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            </div>
                            <div className="template-info">
                                <h4>Creator</h4>
                                <p>Perfect for content creators</p>
                            </div>
                        </div>

                        <div className="main-template-card">
                            <div className="template-preview style-2">
                                <svg width="48" height="48" viewBox="0 0 24 24"
                                    fill="white"><circle cx="9" cy="21"
                                        r="1" /><circle cx="20" cy="21"
                                            r="1" /><path
                                        d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
                            </div>
                            <div className="template-info">
                                <h4>E-Commerce</h4>
                                <p>Showcase products & drive sales</p>
                            </div>
                        </div>

                        <div className="main-template-card">
                            <div className="template-preview style-3">
                                <svg width="48" height="48" viewBox="0 0 24 24"
                                    fill="white"><path
                                        d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>
                            </div>
                            <div className="template-info">
                                <h4>Portfolio</h4>
                                <p>Showcase your best work</p>
                            </div>
                        </div>

                        <div className="main-template-card">
                            <div className="template-preview style-4">
                                <svg width="48" height="48" viewBox="0 0 24 24"
                                    fill="white"><path
                                        d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                            </div>
                            <div className="template-info">
                                <h4>Developer</h4>
                                <p>Link your projects & code</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Use Cases Section --> */}
            <section id="use-cases" className="use-cases-section">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Perfect for any use case</SectionTitle>
                        <SectionSubtitle>See how different professionals
                            use Zurix Pages to achieve their goals</SectionSubtitle>
                    </div>
                    <div className="use-cases-grid">
                        {useCases.map((item, index) => (
                            <FeatureCard key={index} icon={item.icon} title={item.title} variant="use-case">{item.description}</FeatureCard>))}
                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}


            <CtaSection
                title="Start building your page today"
                label="Join thousands of creators, marketers, and brands who use
                            Zurix Pages to drive engagement and grow their
                            audience."
                buttons={[
                    {
                        label: "Get  Started for Free",
                        variant: "btn btn-primary btn-lg",
                        onClick: handleFreeTrial
                    },
                ]}
            />
        </>
    )
}

export default LandingPage