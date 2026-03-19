import React from 'react'
import "../ecommerce/Ecommerce.css"
import Button from '../../component/ui/button/Button'
import useFreeTrial from '../../hooks/useFreeTrial'
import { Link, useNavigate } from 'react-router-dom'
const AgentsAggregation = () => {
    const handleFreeTrial = useFreeTrial();
    const navigate = useNavigate()
    return (
        <>

            {/* <!-- Hero Section - Network Visualization --> */}
            <section className="agents-hero">
                {/* <!-- Animated network background --> */}
                <div className="network-bg">
                    <div className="network-node"></div>
                    <div className="network-node"></div>
                    <div className="network-node"></div>
                    <div className="network-node"></div>
                    <div className="network-node"></div>
                    <div className="network-node"></div>
                    <div className="network-node"></div>
                    <div className="network-node"></div>
                    <div className="network-line"></div>
                    <div className="network-line"></div>
                    <div className="network-line"></div>
                </div>

                <div className="container">
                    <div className="agents-hero-content">
                        <span className="agents-badge">
                            <svg width="18" height="18" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2">
                                <path
                                    d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            Network Management
                        </span>
                        <h1 className="agents-hero-title">One Dashboard.
                            <span>Unlimited Agents.</span></h1>
                        <p className="agents-hero-desc">Scale your affiliate network,
                            reseller program, or multi-location business with
                            centralized link management. Track every agent, every
                            click, every conversion.</p>
                        <div className="agents-cta">
                            <Button variant="btn btn-primary btn-lg" label="Start Free Trial" onClick={handleFreeTrial} />
                            <Button label="Schedule Demo" variant="btn btn-secondary btn-lg" onClick={() => navigate("/", { state: { scrollTo: "contact" } })} />
                        </div>

                        {/* <!-- Dashboard Preview --> */}
                        <div className="agents-dashboard-preview">
                            <div className="agents-dash-header">
                                <span className="agents-dash-title">Network
                                    Overview</span>
                                <span className="agents-dash-status"><span
                                    className="status-dot"></span> All systems
                                    operational</span>
                            </div>
                            <div className="agents-stats-row">
                                <div className="agents-stat-box">
                                    <div className="agents-stat-value">1,247</div>
                                    <div className="agents-stat-label">Active
                                        Agents</div>
                                </div>
                                <div className="agents-stat-box">
                                    <div className="agents-stat-value">892K</div>
                                    <div className="agents-stat-label">Total
                                        Clicks</div>
                                </div>
                                <div className="agents-stat-box">
                                    <div className="agents-stat-value">$127K</div>
                                    <div className="agents-stat-label">Revenue</div>
                                </div>
                                <div className="agents-stat-box">
                                    <div className="agents-stat-value">18.4%</div>
                                    <div className="agents-stat-label">Avg.
                                        Conversion</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Features Section - Horizontal Layout --> */}
            <section className="agents-features">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Built for Scale</h2>
                        <p className="section-subtitle">Everything you need to manage a
                            growing network of agents and affiliates</p>
                    </div>

                    <div className="agents-feature-row">
                        <div className="agents-feature-content">
                            <h3>Multi-Tenant Workspaces</h3>
                            <p>Give each agent their own dashboard while maintaining
                                complete central oversight. Customize permissions,
                                set limits, and monitor activity in real-time.</p>
                            <ul className="feature-checklist">
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Individual agent dashboards
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Role-based access control
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    White-label branding options
                                </li>
                            </ul>
                        </div>
                        <div className="agents-feature-visual">
                            <div className="visual-placeholder">
                                <div className="visual-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2">
                                        <path
                                            d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                </div>
                                <div className="visual-label">Multi-Tenant
                                    Management</div>
                            </div>
                        </div>
                    </div>

                    <div className="agents-feature-row">
                        <div className="agents-feature-content">
                            <h3>Unified Analytics</h3>
                            <p>See the complete picture of your network's
                                performance. Compare agents, identify top
                                performers, and spot trends before they become
                                problems.</p>
                            <ul className="feature-checklist">
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Network-wide performance metrics
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Agent comparison reports
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Automated anomaly detection
                                </li>
                            </ul>
                        </div>
                        <div className="agents-feature-visual">
                            <div className="visual-placeholder">
                                <div className="visual-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2">
                                        <path d="M3 3v18h18" />
                                        <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
                                    </svg>
                                </div>
                                <div className="visual-label">Centralized
                                    Analytics</div>
                            </div>
                        </div>
                    </div>

                    <div className="agents-feature-row">
                        <div className="agents-feature-content">
                            <h3>Automated Commission Tracking</h3>
                            <p>Stop manual tracking. Automatically attribute
                                conversions, calculate commissions, and generate
                                payout reports with complete accuracy.</p>
                            <ul className="feature-checklist">
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Conversion attribution
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Tiered commission structures
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Automated payout reports
                                </li>
                            </ul>
                        </div>
                        <div className="agents-feature-visual">
                            <div className="visual-placeholder">
                                <div className="visual-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2">
                                        <line x1="12" y1="1" x2="12" y2="23" />
                                        <path
                                            d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                    </svg>
                                </div>
                                <div className="visual-label">Commission
                                    Management</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Testimonial --> */}
            <section className="testimonial-dark testimonial-agents">
                <div className="container">
                    <div className="testimonial-content">
                        <div className="testimonial-quote-mark">"</div>
                        <blockquote className="testimonial-quote">
                            Managing 500+ affiliates was chaos before Zurix. Now we
                            have complete visibility, zero commission disputes, and
                            our top agents have increased their performance by 40%.
                        </blockquote>
                        <div className="testimonial-author">
                            <div className="testimonial-avatar">MR</div>
                            <div className="testimonial-author-info">
                                <div className="testimonial-author-name">Michael
                                    Roberts</div>
                                <div className="testimonial-author-role">VP of
                                    Partnerships, TechScale Inc.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}
            <section className="cta-section cta-agents">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Scale Your Network?</h2>
                        <p>Join organizations managing thousands of agents
                            worldwide</p>
                        <Button variant="btn btn-primary btn-lg" label="Start Free Trial" onClick={handleFreeTrial} />
                    </div>
                </div>
            </section>

            {/* <!-- Other Solutions --> */}
            <section className="other-solutions">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Explore Other Solutions</h2>
                    </div>
                    <div className="other-solutions-grid">
                        <Link to="/Ecommerce" className="other-solution-card">
                            <div className="other-solution-icon ecommerce-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path
                                        d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                </svg>
                            </div>
                            <div>
                                <div className="other-solution-title">E-Commerce</div>
                                <div className="other-solution-desc">Trackable product
                                    links & conversion tracking</div>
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
            </section >
        </>
    )
}

export default AgentsAggregation