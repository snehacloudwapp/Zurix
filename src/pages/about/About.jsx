import React from 'react'
import "../about/About.css"
import InfoCard from '../../component/cards/InfoCard';
import SectionSubtitle from '../../component/ui/SectionSubtitle';
import SectionTitle from '../../component/ui/SectionTitle';
import Button from '../../component/ui/button/Button';
import useFreeTrial from '../../hooks/useFreeTrial';
import { useNavigate } from 'react-router-dom';
const About = () => {

    const handleFreeTrial = useFreeTrial();
    const navigate = useNavigate();
    const valuesData = [
        {
            title: "Excellence",
            description:
                "We strive for excellence in everything we build. Every feature, every pixel, every interaction matters.",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>

            ),
        },
        {
            title: "Customer First",
            description:
                "Our customers are at the heart of every decision. We listen, learn, and build solutions that truly help.",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            ),
        },
        {
            title: "Trust & Security",
            description:
                "Security isn't an afterthought. We protect your data with the same care we'd protect our own.",
            icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
        },
        {
            title: "Global Mindset",
            description:
                "We think globally and act locally. Our platform serves users in 190+ countries with localized experiences.",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
            ),
        },
        {
            title: "Innovation",
            description:
                "We embrace change and continuously push boundaries to deliver cutting-edge solutions.",
            icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
        },
        {
            title: "Transparency",
            description:
                "We believe in open communication with our team, customers, and community.",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>
            ),
        },
    ];

    return (
        <>

            {/* <!-- Hero Section --> */}
            <section className="about-hero">
                <div className="container">
                    <span className="about-hero-badge">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2"><path
                                d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle
                                cx="9" cy="7" r="4" /><path
                                d="M23 21v-2a4 4 0 0 0-3-3.87" /><path
                                d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        About Zurix
                    </span>
                    <h1 className="about-hero-title">Making Every Link
                        <span> Count</span></h1>
                    <p className="about-hero-desc">We're on a mission to help businesses
                        of all sizes transform their digital presence through
                        powerful, intelligent link management solutions.</p>
                </div>
            </section>

            {/* <!-- Stats Section --> */}
            <section className="about-stats">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-value">10B+</div>
                            <div className="stat-label">Links Created</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">500K+</div>
                            <div className="stat-label">Active Users</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">190+</div>
                            <div className="stat-label">Countries Served</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">99.9%</div>
                            <div className="stat-label">Uptime</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Mission Section --> */}
            <section className="about-mission">
                <div className="container">
                    <div className="mission-grid">
                        <div className="mission-content">
                            <h2>Our <span>Mission</span></h2>
                            <p>At Zurix, we believe every connection matters. That's
                                why we've built a platform that turns ordinary links
                                into powerful business tools.</p>
                            <p>We empower marketers, businesses, and creators to
                                share, track, and optimize their digital presence
                                with intuitive link management solutions that drive
                                real results.</p>
                            <p>Our goal is simple: help you understand your audience
                                better and grow your business faster through the
                                power of smart links.</p>
                        </div>
                        <div className="mission-visual">
                            <div className="mission-card">
                                <div className="mission-card-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><path
                                            d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path
                                            d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
                                </div>
                                <h3>Connect Everything</h3>
                                <p>Transform every link into a gateway of insights
                                    and engagement.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Story Section --> */}
            <section className="about-story">
                <div className="container">
                    <div className="story-header">
                        <SectionTitle>Our Journey</SectionTitle>
                        <SectionSubtitle>From a simple idea to a global platform trusted by
                            millions</SectionSubtitle>
                    </div>
                    <div className="story-timeline">
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-year"><span>2019</span></div>
                            <div className="timeline-content">
                                <h3>The Beginning</h3>
                                <p>Zurix was founded with a vision to make link
                                    management accessible and powerful for everyone.
                                    Started in a small office with just 3 team
                                    members.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-year"><span>2022</span></div>
                            <div className="timeline-content">
                                <h3>First Million Users</h3>
                                <p>Reached our first million users and launched QR
                                    code generation feature. Expanded our team to 25
                                    members across 5 countries.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-year"><span>2024</span></div>
                            <div className="timeline-content">
                                <h3>Enterprise Launch</h3>
                                <p>Introduced enterprise-grade features including
                                    SSO, advanced analytics, and custom domains.
                                    Secured Series A funding.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-year"><span>2026</span></div>
                            <div className="timeline-content">
                                <h3>Global Expansion</h3>
                                <p>Now serving 500K+ users worldwide with 10B+ links
                                    created. Opened offices in London, Singapore,
                                    and Sydney.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Valu  es Section --> */}
            <section className="about-values">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Our Core Values</SectionTitle>
                        <SectionSubtitle>The principles that guide
                            everything we do</SectionSubtitle>

                    </div>
                    <div className="values-grid">
                        {valuesData && valuesData.map((value, i) => (
                            <InfoCard key={i} variant='value' icon={value.icon} title={value.title} description={value.description} />
                        ))}
                    </div>
                </div>
            </section>

            {/* <!-- Team Section --> */}
            <section className="about-team">
                <div className="container">
                    <div className="team-header">
                        <h2>Meet Our Leadership</h2>
                        <p>The passionate team driving Zurix forward</p>
                    </div>
                    <div className="team-grid">
                        <div className="team-card">
                            <div className="team-avatar">AK</div>
                            <h4>Alex Kumar</h4>
                            <div className="team-role">CEO & Co-founder</div>
                            <div className="team-bio">Former VP at leading tech company.
                                15+ years in product development.</div>
                            <div className="team-social">
                                <a href="#"><svg width="16" height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"><path
                                        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect
                                        x="2" y="9" width="4"
                                        height="12" /><circle cx="4" cy="4"
                                            r="2" /></svg></a>
                                <a href="#"><svg width="16" height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"><path
                                        d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg></a>
                            </div>
                        </div>
                        <div className="team-card">
                            <div className="team-avatar">SM</div>
                            <h4>Sarah Mitchell</h4>
                            <div className="team-role">CTO & Co-founder</div>
                            <div className="team-bio">Engineering leader with experience
                                at Fortune 500 companies.</div>
                            <div className="team-social">
                                <a href="#"><svg width="16" height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"><path
                                        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect
                                        x="2" y="9" width="4"
                                        height="12" /><circle cx="4" cy="4"
                                            r="2" /></svg></a>
                                <a href="#"><svg width="16" height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"><path
                                        d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg></a>
                            </div>
                        </div>
                        <div className="team-card">
                            <div className="team-avatar">JC</div>
                            <h4>James Chen</h4>
                            <div className="team-role">Chief Product Officer</div>
                            <div className="team-bio">Product visionary. Previously
                                built products used by 100M+ users.</div>
                            <div className="team-social">
                                <a href="#"><svg width="16" height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"><path
                                        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect
                                        x="2" y="9" width="4"
                                        height="12" /><circle cx="4" cy="4"
                                            r="2" /></svg></a>
                                <a href="#"><svg width="16" height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"><path
                                        d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg></a>
                            </div>
                        </div>
                        <div className="team-card">
                            <div className="team-avatar">EP</div>
                            <h4>Elena Popov</h4>
                            <div className="team-role">VP of Marketing</div>
                            <div className="team-bio">Growth expert who scaled startups
                                from 0 to millions of users.</div>
                            <div className="team-social">
                                <a href="#"><svg width="16" height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"><path
                                        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect
                                        x="2" y="9" width="4"
                                        height="12" /><circle cx="4" cy="4"
                                            r="2" /></svg></a>
                                <a href="#"><svg width="16" height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"><path
                                        d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Partners Section --> */}
            <section className="about-partners">
                <div className="container">
                    <div className="partners-header">

                        <h2>Backed By The Best</h2>
                        <p>Trusted by industry leaders and supported by top
                            investors</p>
                    </div>
                    <div className="partners-logos">
                        <div className="partner-logo">TechVentures</div>
                        <div className="partner-logo">GlobalVC</div>
                        <div className="partner-logo">InnovateFund</div>
                        <div className="partner-logo">StartupLab</div>
                        <div className="partner-logo">FutureScale</div>
                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}
            <section className="about-cta">
                <div className="container">
                    <div className="cta-box">
                        <h2>Join the Zurix Community</h2>
                        <p>Ready to transform your link strategy? Join 500,000+
                            users who trust Zurix for their link management
                            needs.</p>
                        <div className="cta-buttons">
                            <Button label=" Get Started Free" variant="btn btn-primary btn-lg" onClick={handleFreeTrial} />
                            <Button label="Contact Sales" variant="btn btn-secondary btn-lg" onClick={() => navigate("/", { state: { scrollTo: "contact" } })} />
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default About