import React from 'react'
import "../ecommerce/Ecommerce.css"
import Button from '../../component/ui/button/Button'
import useFreeTrial from '../../hooks/useFreeTrial'
import { Link, useNavigate } from 'react-router-dom'
const Financial = () => {
    const handleFreeTrial = useFreeTrial();
    const navigate = useNavigate();
    return (
        <>
            {/* <!-- Hero Section --> */}
            <section className="financial-hero">
                <div className="container">
                    <div className="financial-hero-content">
                        <span className="financial-badge">
                            <svg width="18" height="18" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                strokeWidth="2"><path
                                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            Enterprise Security
                        </span>
                        <h1 className="financial-hero-title">Bank-Grade Security for
                            <span> Every Link</span></h1>
                        <p className="financial-hero-desc">Trusted by leading financial
                            institutions worldwide. Enterprise-grade encryption,
                            complete audit trails, and compliance-ready features for
                            your most sensitive communications.</p>
                        <div className="financial-cta">
                            <Button variant="btn btn-primary btn-lg" label="Request Demo" onClick={handleFreeTrial} />
                            <Button variant="btn btn-secondary btn-lg" label="Talk to Security Team" onClick={() => navigate("/", { state: { scrollTo: "contact" } })} />
                        </div>
                        <div className="trust-badges">
                            <div className="trust-badge"><svg viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                strokeWidth="2"><path
                                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                SOC 2 Type II</div>
                            <div className="trust-badge"><svg viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                strokeWidth="2"><rect x="3" y="11" width="18"
                                    height="11" rx="2" ry="2" /><path
                                    d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                256-bit Encryption</div>
                            <div className="trust-badge"><svg viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                strokeWidth="2"><circle cx="12" cy="12"
                                    r="10" /><polyline
                                    points="12 6 12 12 16 14" /></svg> 99.99%
                                Uptime SLA</div>
                            <div className="trust-badge"><svg viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                strokeWidth="2"><path
                                    d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline
                                    points="14 2 14 8 20 8" /></svg> GDPR
                                Compliant</div>
                        </div>
                    </div>
                    <div className="financial-visual">
                        <div className="security-shield">
                            <div className="shield-ring"></div>
                            <div className="shield-ring"></div>
                            <div className="shield-main">
                                <div className="shield-icon"><svg width="64" height="64"
                                    viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"><path
                                        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path
                                        d="M9 12l2 2 4-4" /></svg></div>
                                <div
                                    className="shield-text"><h4>Protected</h4><p>Enterprise
                                        Security Active</p></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Features Section --> */}
            <section className="financial-features">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Enterprise Security Features</h2>
                        <p className="section-subtitle">Built from the ground up for
                            regulated industries</p>
                    </div>
                    <div className="financial-features-grid">
                        <div className="financial-feature-card">
                            <span className="financial-feature-number">01</span>
                            <div className="financial-feature-icon"><svg width="28"
                                height="28" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2"><rect
                                    x="3" y="11" width="18" height="11" rx="2"
                                    ry="2" /><path
                                    d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div>
                            <h3>End-to-End Encryption</h3>
                            <p>All data encrypted with 256-bit AES at rest and TLS
                                1.3 in transit. Your sensitive links stay protected
                                at every step.</p>
                        </div>
                        <div className="financial-feature-card">
                            <span className="financial-feature-number">02</span>
                            <div className="financial-feature-icon"><svg width="28"
                                height="28" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2"><path
                                    d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline
                                    points="14 2 14 8 20 8" /><line x1="16"
                                        y1="13" x2="8" y2="13" /><line x1="16"
                                            y1="17" x2="8" y2="17" /></svg></div>
                            <h3>Complete Audit Trails</h3>
                            <p>Immutable logs of every action. Generate compliance
                                reports in seconds. Be audit-ready at any
                                moment.</p>
                        </div>
                        <div className="financial-feature-card">
                            <span className="financial-feature-number">03</span>
                            <div className="financial-feature-icon"><svg width="28"
                                height="28" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2"><path
                                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg></div>
                            <h3>Regulatory Compliance</h3>
                            <p>SOC 2 Type II certified, GDPR compliant, and built to
                                meet industry-specific requirements for financial
                                services.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Compliance Section --> */}
            <section className="compliance-section">
                <div className="container">
                    <div className="section-header-dark">
                        <h2>Compliance & Certifications</h2>
                        <p>Trusted by regulated institutions worldwide</p>
                    </div>
                    <div className="compliance-grid">
                        <div className="compliance-card"><div
                            className="compliance-icon"><svg width="40" height="40"
                                viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="1.5"><path
                                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path
                                    d="M9 12l2 2 4-4" /></svg></div><h4>SOC 2
                                        Type II</h4><p>Annual third-party audits</p></div>
                        <div className="compliance-card"><div
                            className="compliance-icon"><svg width="40" height="40"
                                viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="1.5"><circle
                                    cx="12" cy="12" r="10" /><line x1="2"
                                        y1="12" x2="22" y2="12" /><path
                                    d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg></div><h4>GDPR</h4><p>EU
                                        data protection compliant</p></div>
                        <div className="compliance-card"><div
                            className="compliance-icon"><svg width="40" height="40"
                                viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="1.5"><rect
                                    x="3" y="11" width="18" height="11" rx="2"
                                    ry="2" /><path
                                    d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div><h4>ISO
                                        27001</h4><p>Information security
                                            certified</p></div>
                        <div className="compliance-card"><div
                            className="compliance-icon"><svg width="40" height="40"
                                viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="1.5"><path
                                    d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle
                                    cx="12" cy="12" r="3" /></svg></div><h4>24/7
                                        Monitoring</h4><p>Real-time security
                                            operations</p></div>
                    </div>
                </div>
            </section>

            {/* <!-- Testimonial --> */}
            <section className="testimonial-dark testimonial-financial">
                <div className="container">
                    <div className="testimonial-content">
                        <div className="testimonial-quote-mark">"</div>
                        <blockquote className="testimonial-quote">As a regulated
                            financial institution, security is non-negotiable.
                            Zurix's audit trail features reduced our compliance
                            preparation time by 70% and gave us confidence in every
                            link we share.</blockquote>
                        <div className="testimonial-author">
                            <div className="testimonial-avatar">JC</div>
                            <div className="testimonial-author-info">
                                <div className="testimonial-author-name">Jennifer
                                    Chen</div>
                                <div className="testimonial-author-role">CISO, Pacific
                                    Coast Credit Union</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}
            <section className="cta-section cta-financial">
                <div className="container">
                    <div className="cta-financial-grid">
                        <div className="cta-financial-text">
                            <h2>Ready for Enterprise Security?</h2>
                            <p>Join 500+ financial institutions trusting Zurix with
                                their most sensitive communications.</p>
                            <div className="cta-financial-buttons">
                                <a href="signup.html"
                                    className="btn btn-primary btn-lg">Schedule Security
                                    Review</a>
                                <a href="index.html#contact"
                                    className="btn btn-secondary btn-lg">Contact
                                    Sales</a>
                            </div>
                        </div>
                        <div className="cta-form-card">
                            <h3>Request a Security Assessment</h3>
                            <form className="form-stack">
                                <div className="form-group"><label
                                    className="form-label">Work Email</label><input
                                        type="email" className="form-input"
                                        placeholder="you@institution.com" /></div>
                                <div className="form-group"><label
                                    className="form-label">Institution
                                    Type</label><select
                                        className="form-input"><option value>Select
                                            type</option><option>Banking</option><option>Insurance</option><option>Investment</option><option>Credit
                                                Union</option><option>Fintech</option></select></div>
                                <button type="submit"
                                    className="btn btn-primary btn-full">Request
                                    Assessment</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Other Solutions --> */}
            <section className="other-solutions">
                <div className="container">
                    <div className="section-header"><h2 className="section-title">Explore
                        Other Solutions</h2></div>
                    <div className="other-solutions-grid">
                        <Link to="/Ecommerce" className="other-solution-card">
                            <div
                                className="other-solution-icon ecommerce-icon"><svg
                                    width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><circle cx="9" cy="21"
                                        r="1" /><circle cx="20" cy="21"
                                            r="1" /><path
                                        d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg></div><div><div
                                            className="other-solution-title">E-Commerce</div><div
                                                className="other-solution-desc">Trackable product
                                    links & conversion tracking</div></div></Link>
                        < Link to="/AgentsAggregation"
                            className="other-solution-card"><div
                                className="other-solution-icon agents-icon"><svg
                                    width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path
                                        d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle
                                        cx="9" cy="7" r="4" /><path
                                        d="M23 21v-2a4 4 0 0 0-3-3.87" /><path
                                        d="M16 3.13a4 4 0 0 1 0 7.75" /></svg></div><div><div
                                            className="other-solution-title">Agents
                                            Aggregation</div><div
                                                className="other-solution-desc">Multi-agent link
                                    management</div></div></Link>
                    </div>
                </div>
            </section>


        </>
    )
}

export default Financial