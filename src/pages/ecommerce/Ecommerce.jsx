import React from 'react'
import "../ecommerce/Ecommerce.css"
import InfoCard from '../../component/cards/InfoCard';
import Button from '../../component/ui/button/Button';
import useFreeTrial from '../../hooks/useFreeTrial';
import CtaSection from '../../component/sections/ctaSection/CtaSection';
import { Link, useNavigate, useNavigation } from 'react-router-dom';
const Ecommerce = () => {
    let navigate = useNavigate()
    const handleFreeTrial = useFreeTrial()
    const ecommerceFeatures = [
        {
            title: "Product Links",
            description:
                "Create branded links for every product with custom slugs and UTM tracking",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
            ),
        },
        {
            title: "Conversion Tracking",
            description:
                "See exactly which links drive sales with real-time conversion data",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3v18h18" />
                    <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
                </svg>
            ),
        },
        {
            title: "QR for Packaging",
            description:
                "Add scannable QR codes to products for reviews and reorders",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                    <path d="M14 14h7v7h-7z" />
                </svg>
            ),
        },
        {
            title: "Influencer Tracking",
            description:
                "Give each influencer unique links and track their ROI automatically",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            {/* <!-- Hero Section - Diagonal Split Design --> */}
            <section className="ecommerce-hero">
                <div className="container">
                    <div className="ecommerce-hero-content">
                        <span className="ecommerce-badge">
                            <svg width="18" height="18" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="20" cy="21" r="1" />
                                <path
                                    d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                            </svg>
                            E-Commerce Solution
                        </span>
                        <h1 className="ecommerce-hero-title">Turn Every Link Into a
                            <span>Sales Machine</span></h1>
                        <p className="ecommerce-hero-desc">Track every click, measure
                            every conversion, and optimize every campaign. Zurix
                            gives e-commerce brands the link intelligence they need
                            to dominate online sales.</p>
                        <div className="ecommerce-cta">
                            <Button label="Start Free Trial" variant="btn btn-primary btn-lg" onClick={handleFreeTrial} />
                            <Button label="Watch Demo" variant="btn btn-secondary btn-lg" onClick={() => navigate("/", { state: { scrollTo: "contact" } })} />
                        </div>
                    </div>
                    <div className="ecommerce-visual">
                        <div className="floating-card">
                            <div className="product-card-img">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="3" width="18" height="18"
                                        rx="2" />
                                    <circle cx="8.5" cy="8.5" r="1.5" />
                                    <path d="M21 15l-5-5L5 21" />
                                </svg>
                            </div>
                            <div className="product-card-title">Summer Collection</div>
                            <div className="product-card-price">$49.99</div>
                            <div className="product-card-stats">
                                <div className="mini-stat">
                                    <div className="mini-stat-value">2.4K</div>
                                    <div className="mini-stat-label">Clicks</div>
                                </div>
                                <div className="mini-stat">
                                    <div className="mini-stat-value">12%</div>
                                    <div className="mini-stat-label">Conv.</div>
                                </div>
                            </div>
                        </div>
                        <div className="floating-card">
                            <div className="product-card-img">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="2">
                                    <path
                                        d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                </svg>
                            </div>
                            <div className="product-card-title">Flash Sale Item</div>
                            <div className="product-card-price">$29.99</div>
                            <div className="product-card-stats">
                                <div className="mini-stat">
                                    <div className="mini-stat-value">5.1K</div>
                                    <div className="mini-stat-label">Clicks</div>
                                </div>
                                <div className="mini-stat">
                                    <div className="mini-stat-value">18%</div>
                                    <div className="mini-stat-label">Conv.</div>
                                </div>
                            </div>
                        </div>
                        <div className="floating-card">
                            <div className="product-card-img">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="2">
                                    <polygon
                                        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                            </div>
                            <div className="product-card-title">Best Seller</div>
                            <div className="product-card-price">$79.99</div>
                            <div className="product-card-stats">
                                <div className="mini-stat">
                                    <div className="mini-stat-value">8.7K</div>
                                    <div className="mini-stat-label">Clicks</div>
                                </div>
                                <div className="mini-stat">
                                    <div className="mini-stat-value">22%</div>
                                    <div className="mini-stat-label">Conv.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Stats Banner --> */}
            <section className="ecommerce-stats-banner">
                <div className="container">
                    <div className="stats-banner-grid">
                        <div>
                            <div className="banner-stat-value">3.2x</div>
                            <div className="banner-stat-label">Higher Click-Through
                                Rate</div>
                        </div>
                        <div>
                            <div className="banner-stat-value">47%</div>
                            <div className="banner-stat-label">Increase in
                                Conversions</div>
                        </div>
                        <div>
                            <div className="banner-stat-value">$2.4M</div>
                            <div className="banner-stat-label">Revenue Tracked
                                Monthly</div>
                        </div>
                        <div>
                            <div className="banner-stat-value">15K+</div>
                            <div className="banner-stat-label">E-Commerce Brands</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Features Section --> */}
            <section className="ecommerce-features">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Everything You Need to Sell
                            More</h2>
                        <p className="section-subtitle">Powerful tools designed
                            specifically for e-commerce success</p>
                    </div>
                    <div className="ecommerce-features-grid">
                        {ecommerceFeatures && ecommerceFeatures.map((feature, index) => (
                            <InfoCard key={index} variant="ecommerce-feature" icon={feature.icon} title={feature.title} description={feature.description} />
                        ))}
                    </div>
                </div>
            </section>

            {/* <!-- Testimonial --> */}
            <section className="testimonial-dark testimonial-ecommerce">
                <div className="container">
                    <div className="testimonial-content">
                        <div className="testimonial-quote-mark">"</div>
                        <blockquote className="testimonial-quote">
                            Zurix helped us increase our conversion rate by 47% in
                            just 3 months. The ability to track every link across
                            all our marketing channels has been game-changing.
                        </blockquote>
                        <div className="testimonial-author">
                            <div className="testimonial-avatar">SK</div>
                            <div className="testimonial-author-info">
                                <div className="testimonial-author-name">Sarah Kim</div>
                                <div className="testimonial-author-role">Marketing
                                    Director, Fashion Forward</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}
            <CtaSection
                title="Ready to Supercharge Your Sales?"
                label="Join 15,000+ e-commerce brands using Zurix to optimize their marketing"
                buttons={[
                    {
                        label: "Start Free Trial",
                        variant: "btn btn-primary btn-lg",
                        onClick: handleFreeTrial
                    },
                ]}
            />
            {/* <!-- Other Solutions --> */}
            <section className="other-solutions">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Explore Other Solutions</h2>
                    </div>
                    <div className="other-solutions-grid">
                        <Link to="/AgentsAggregation"
                            className="other-solution-card">
                            <div className="other-solution-icon agents-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path
                                        d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                </svg>
                            </div>
                            <div>
                                <div className="other-solution-title">Agents
                                    Aggregation</div>
                                <div className="other-solution-desc">Multi-agent link
                                    management</div>
                            </div>
                        </Link>
                        <Link to="/Financial" className="other-solution-card">
                            <div className="other-solution-icon financial-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <line x1="12" y1="1" x2="12" y2="23" />
                                    <path
                                        d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                </svg>
                            </div>
                            <div>
                                <div className="other-solution-title">Financial
                                    Services</div>
                                <div className="other-solution-desc">Enterprise security
                                    & compliance</div>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>



        </>
    )
}

export default Ecommerce