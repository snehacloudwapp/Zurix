import React from 'react'
import "../customDomains/CustomDomains.css"
import CtaSection from '../../component/sections/ctaSection/CtaSection'
import InfoCard from '../../component/cards/InfoCard';
import SectionTitle from '../../component/ui/SectionTitle';
import SectionSubtitle from '../../component/ui/SectionSubtitle';
import HeroTitle from '../../component/ui/HeroTitle';
import HeroDescription from '../../component/ui/HeroDescription';
import Button from '../../component/ui/button/Button';
import useFreeTrial from '../../hooks/useFreeTrial';
const CustomDomains = () => {
    const handleFreeTrial = useFreeTrial();
    const benefitsData = [
        {
            title: "Build Trust",
            description:
                "Branded links appear more trustworthy to your audience. People are more likely to click links that show your brand name.",
            icon: (
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
            ),
        },
        {
            title: "Increase Click Rates",
            description:
                "Custom domains can increase click-through rates by up to 34%. Make every link count with your brand.",
            icon: (
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            ),
        },
        {
            title: "Strengthen Brand",
            description:
                "Every link reinforces your brand identity. Consistent branding across all touchpoints builds recognition.",
            icon: (
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                </svg>
            ),
        },
    ];
    const faqData = [
        {
            question: "Can I use my existing domain?",
            answer:
                "Yes! You can connect any domain you already own. We'll guide you through the simple DNS configuration process.",
        },
        {
            question: "How long does setup take?",
            answer:
                "Most domains are active within 5-10 minutes. DNS propagation can occasionally take up to 24 hours depending on your provider.",
        },
        {
            question: "Is SSL included?",
            answer:
                "Yes, every custom domain automatically gets a free SSL certificate. Your links will always use secure HTTPS.",
        },
        {
            question: "How many domains can I add?",
            answer:
                "It depends on your plan. Free accounts can add 1 domain, Pro accounts get 5, and Enterprise accounts have unlimited domains.",
        },
        {
            question: "What if I already have links on Zurix.io?",
            answer:
                "Existing links continue to work. You can create new links with your custom domain, or migrate existing ones.",
        },
        {
            question: "Do you support subdomains?",
            answer:
                "Yes! You can use subdomains like go.yourbrand.com or links.yourbrand.com for your short links.",
        },
    ];
    const featuresData = [
        {
            title: "Free SSL Certificate",
            description: "Every custom domain gets automatic HTTPS encryption",
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
            ),
        },
        {
            title: "Instant Redirects",
            description: "Lightning-fast global CDN ensures quick redirect times",
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
            ),
        },
        {
            title: "Full Analytics",
            description: "Track all clicks, devices, and locations for your branded links",
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 20V10" />
                    <path d="M12 20V4" />
                    <path d="M6 20v-6" />
                </svg>
            ),
        },
        {
            title: "Team Access",
            description: "Share domains across your team with role-based permissions",
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
        },
    ];

    return (
        <>
            {/* <!-- Hero Section --> */}
            <section className="domains-hero">
                <div className="container">
                    <div className="domains-hero-content">
                        <span className="domains-hero-eyebrow">
                            <svg width="18" height="18" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                strokeWidth="2"><circle cx="12" cy="12"
                                    r="10" /><line x1="2" y1="12" x2="22"
                                        y2="12" /><path
                                    d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                            Custom Domains
                        </span>
                        <HeroTitle>Brand your links with
                            <span>custom domains</span></HeroTitle>
                        <HeroDescription>Use your own domain for
                            short links. Build trust, increase click rates, and
                            strengthen your brand identity with every link you
                            share.</HeroDescription>

                        <div className="domains-hero-cta">
                            <Button variant="btn btn-primary btn-lg" label="Get Your Domain" onClick={handleFreeTrial} />
                            <Button variant="btn btn-secondary btn-lg" label="How It Works" onClick={() => document.getElementById("how-it-works").scrollIntoView({ behavior: "smooth" })} />

                        </div>
                    </div>

                    <div className="domain-search-preview">
                        <div className="search-header">
                            <SectionTitle as="h3" variant="search-header h3">Find Your Perfect Domain</SectionTitle>
                            <SectionSubtitle variant="search-header p">Search for available domains to brand your links</SectionSubtitle>

                        </div>
                        <div className="home-search-box">
                            <div className="search-input-group">
                                <input type="text" className="search-input"
                                    placeholder="yourbrand" value="yourbrand" />
                                <button className="search-btn">Search</button>
                            </div>
                            <div className="domain-suggestions">
                                <div className="domain-suggestion">
                                    <span className="domain-name">yourbrand<span
                                        className="tld">.link</span></span>
                                    <div className="domain-status available">
                                        <span
                                            className="status-badge available">Available</span>
                                    </div>
                                </div>
                                <div className="domain-suggestion">
                                    <span className="domain-name">yourbrand<span
                                        className="tld">.io</span></span>
                                    <div className="domain-status available">
                                        <span
                                            className="status-badge available">Available</span>
                                    </div>
                                </div>
                                <div className="domain-suggestion">
                                    <span className="domain-name">yourbrand<span
                                        className="tld">.co</span></span>
                                    <div className="domain-status taken">
                                        <span className="status-badge taken">Taken</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Benefits Section --> */}
            <section className="benefits-section">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Why use custom domains?</SectionTitle>
                        <SectionSubtitle>Transform generic short links
                            into powerful branded assets</SectionSubtitle>

                    </div>

                    <div className="benefits-grid">
                        {benefitsData.map((item, index) => (
                            <InfoCard
                                key={index}
                                variant="benefit"
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>

                </div>
            </section>


            {/* <!-- How It Works Section --> */}
            <section id="how-it-works" className="how-it-works-section">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Set up in minutes</SectionTitle>
                        <SectionSubtitle>Getting started with custom
                            domains is easy</SectionSubtitle>
                    </div>

                    <div className="steps-container">
                        <div className="step-card">
                            <div className="step-number">1</div>
                            <h3>Choose Domain</h3>
                            <p>Search for available domains or use one you already
                                own</p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">2</div>
                            <h3>Configure DNS</h3>
                            <p>Add our DNS records to your domain provider</p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">3</div>
                            <h3>Verify Domain</h3>
                            <p>We'll automatically verify your domain setup</p>
                        </div>

                        <div className="step-card">
                            <div className="step-number">4</div>
                            <h3>Start Sharing</h3>
                            <p>Create branded short links with your custom
                                domain</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Features Section --> */}
            <section className="domains-features">
                <div className="container">
                    <div className="domains-features-grid">
                        <div className="features-content">
                            <SectionTitle>Powerful domain features</SectionTitle>
                            <SectionSubtitle>Everything you need to
                                manage branded links at scale</SectionSubtitle>


                            <div className="features-list">
                                {featuresData && featuresData.map((item, index) => (
                                    <div className="feature-item-card">
                                        <div className="feature-item-icon">
                                            {item.icon}
                                        </div>
                                        <div className="feature-item-content">
                                            <h4>{item.title}</h4>
                                            <p>{item.description}</p>
                                        </div>
                                    </div>

                                ))}


                            </div>
                        </div>

                        <div className="features-visual">
                            <div className="domain-card">
                                <div className="domain-card-header">
                                    <div className="domain-icon">
                                        <svg width="24" height="24"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><circle cx="12" cy="12"
                                                r="10" /><line x1="2" y1="12"
                                                    x2="22" y2="12" /><path
                                                d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                                    </div>
                                    <div>
                                        <div
                                            className="domain-card-title">go.yourbrand.com</div>
                                        <div className="domain-card-subtitle">Active •
                                            24 links created</div>
                                    </div>
                                </div>
                                <div className="domain-links-list">
                                    <div className="domain-link-item">
                                        <span
                                            className="link-url">go.yourbrand.com/launch</span>
                                        <span className="link-clicks">
                                            <svg width="12" height="12"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"><path
                                                    d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle
                                                    cx="12" cy="12" r="3" /></svg>
                                            2.4k clicks
                                        </span>
                                    </div>
                                    <div className="domain-link-item">
                                        <span
                                            className="link-url">go.yourbrand.com/demo</span>
                                        <span className="link-clicks">
                                            <svg width="12" height="12"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"><path
                                                    d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle
                                                    cx="12" cy="12" r="3" /></svg>
                                            1.8k clicks
                                        </span>
                                    </div>
                                    <div className="domain-link-item">
                                        <span
                                            className="link-url">go.yourbrand.com/pricing</span>
                                        <span className="link-clicks">
                                            <svg width="12" height="12"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"><path
                                                    d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle
                                                    cx="12" cy="12" r="3" /></svg>
                                            956 clicks
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Pricing Section --> */}
            <section className="domains-pricing">
                <div className="container">
                    <div className="pricing-intro">
                        <SectionTitle>Domain pricing</SectionTitle>
                        <SectionSubtitle>Register a new domain or connect your existing one. All
                            plans include SSL and unlimited links.</SectionSubtitle>
                    </div>

                    <div className="tld-pricing-grid">
                        <div className="tld-card popular">
                            <div className="tld-name">.link</div>
                            <div className="tld-price">$9.99<span>/year</span></div>
                        </div>
                        <div className="tld-card">
                            <div className="tld-name">.io</div>
                            <div className="tld-price">$39.99<span>/year</span></div>
                        </div>
                        <div className="tld-card">
                            <div className="tld-name">.co</div>
                            <div className="tld-price">$29.99<span>/year</span></div>
                        </div>
                        <div className="tld-card">
                            <div className="tld-name">.com</div>
                            <div className="tld-price">$12.99<span>/year</span></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- FAQ Section --> */}
            <section id="faq" className="domains-faq">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Frequently asked questions</SectionTitle>
                        <SectionSubtitle>Everything you need to know
                            about custom domains</SectionSubtitle>
                    </div>
                    <div className="faq-grid">
                        {
                            faqData && faqData.map((faq, index) => (
                                <div className="faq-item" key={index}>
                                    <h3>{faq.question}</h3>
                                    <p>{faq.answer}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </section>
            {/* <!-- CTA Section --> */}

            <CtaSection
                title="Ready to brand your links?"
                label="Join thousands of businesses using custom domains to
                build trust and increase engagement."
                buttons={[
                    {
                        label: "Get Started Free",
                        variant: "btn btn-primary btn-lg",
                        onClick: handleFreeTrial
                    },
                ]}
            />
        </>
    )
}

export default CustomDomains;