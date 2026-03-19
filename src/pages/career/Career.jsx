import React from 'react'
import "../career/Career.css"
import InfoCard from '../../component/cards/InfoCard';
import CtaSection from '../../component/sections/ctaSection/CtaSection';
import { useNavigate } from 'react-router-dom';

const Career = () => {
    const navigate = useNavigate()
    const cultureCardsData = [
        {
            title: "Remote-First",
            description:
                "Work from anywhere in the world. We believe great work happens when you're comfortable and inspired.",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            ),
        },
        {
            title: "Inclusive Environment",
            description:
                "We celebrate diversity and create a space where everyone's voice is heard and valued.",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
        },
        {
            title: "Impact-Driven",
            description:
                "Every team member makes a real impact. We ship fast, iterate often, and celebrate wins together.",
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
            ),
        },
    ];
    const benefitsData = [
        {
            title: "Health Insurance",
            description: "Comprehensive coverage for you and family",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
            ),
        },
        {
            title: "Unlimited PTO",
            description: "Take time off when you need it",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
            ),
        },
        {
            title: "Equipment Budget",
            description: "$3,000 for your home office setup",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
            ),
        },
        {
            title: "Learning Budget",
            description: "$1,500/year for courses & books",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
            ),
        },
        {
            title: "Equity",
            description: "Stock options to share in our success",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
            ),
        },
        {
            title: "Remote Work",
            description: "Work from home or co-working space",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
            ),
        },
        {
            title: "Team Retreats",
            description: "Annual all-company meetups",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            ),
        },
    ];

    return (
        <>

            {/* <!-- Hero Section --> */}
            <section className="career-hero">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <span className="career-hero-badge">
                                <svg width="18" height="18" viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor" strokeWidth="2"><path
                                        d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle
                                        cx="8.5" cy="7" r="4" /><path
                                        d="M20 8v6" /><path d="M23 11h-6" /></svg>
                                We're Hiring
                            </span>
                            <h1 className="career-hero-title">Build the Future of
                                <span> Link Management</span></h1>
                            <p className="career-hero-desc">Join our team of innovators,
                                builders, and dreamers. We're on a mission to
                                transform how businesses connect with their
                                audiences through intelligent link management.</p>
                            <div className="hero-stats">
                                <div className="hero-stat">
                                    <div className="hero-stat-value">150+</div>
                                    <div className="hero-stat-label">Team Members</div>
                                </div>
                                <div className="hero-stat">
                                    <div className="hero-stat-value">12</div>
                                    <div className="hero-stat-label">Open
                                        Positions</div>
                                </div>
                                <div className="hero-stat">
                                    <div className="hero-stat-value">15+</div>
                                    <div className="hero-stat-label">Countries</div>
                                </div>
                            </div>
                        </div>
                        <div className="hero-visual">
                            <div className="floating-cards">
                                <div className="float-card float-card-1">
                                    <div className="float-card-icon">
                                        <svg width="20" height="20"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
                                                points="22 4 12 14.01 9 11.01" /></svg>
                                    </div>
                                    <h4>Remote-First</h4>
                                    <p>Work from anywhere</p>
                                </div>
                                <div className="float-card float-card-2">
                                    <div className="float-card-icon">
                                        <svg width="20" height="20"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle
                                                cx="9" cy="7" r="4" /><path
                                                d="M23 21v-2a4 4 0 0 0-3-3.87" /><path
                                                d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                                    </div>
                                    <h4>Diverse Team</h4>
                                    <p>Global perspectives</p>
                                </div>
                                <div className="float-card float-card-3">
                                    <div className="float-card-icon">
                                        <svg width="20" height="20"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M18 20V10" /><path
                                                d="M12 20V4" /><path
                                                d="M6 20v-6" /></svg>
                                    </div>
                                    <h4>Fast Growth</h4>
                                    <p>Career advancement</p>
                                </div>
                                <div className="float-card float-card-4">
                                    <div className="float-card-icon">
                                        <svg width="20" height="20"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><polygon
                                                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                    </div>
                                    <h4>Great Culture</h4>
                                    <p>Work-life balance</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Culture Section --> */}
            <section className="career-culture">
                <div className="container">
                    <div className="culture-header">
                        <h2>Our <span>Culture</span></h2>
                        <p>We believe in creating an environment where everyone can
                            do their best work</p>
                    </div>
                    <div className="culture-grid">
                        {cultureCardsData.map((item, index) => (
                            <InfoCard
                                key={index}
                                variant="culture"
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* <!-- Benefits Section --> */}
            <section className="career-benefits">
                <div className="container">
                    <div className="benefits-header">
                        <h2>Benefits & Perks</h2>
                        <p>We take care of our team so they can focus on doing great
                            work</p>
                    </div>
                    <div className="benefits-grid">
                        {benefitsData && benefitsData.map((benefit, index) => (
                            <InfoCard key={index}
                                variant="benefit"
                                icon={benefit.icon}
                                title={benefit.title}
                                description={benefit.description}
                                headingLevel="h4"
                            />

                        ))}
                    </div>

                </div>
            </section>

            {/* <!-- Open Positions --> */}
            <section className="career-positions">
                <div className="container">
                    <div className="positions-header">
                        <h2>Open Positions</h2>
                        <p>Find your next career opportunity at Zurix</p>
                    </div>

                    {/* <!-- Department Filter --> */}
                    <div className="department-filter">
                        <button className="filter-btn active">All Departments</button>
                        <button className="filter-btn">Engineering</button>
                        <button className="filter-btn">Product</button>
                        <button className="filter-btn">Design</button>
                        <button className="filter-btn">Marketing</button>
                        <button className="filter-btn">Sales</button>
                    </div>

                    {/* <!-- Job Listings --> */}
                    <div className="jobs-list">
                        <a href="#" className="job-card">
                            <div className="job-info">
                                <h3>Senior Full-Stack Engineer</h3>
                                <div className="job-meta">
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><rect x="2" y="7"
                                                width="20" height="14" rx="2"
                                                ry="2" /><path
                                                d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                        Engineering
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle
                                                cx="12" cy="10" r="3" /></svg>
                                        Remote (US/EU)
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><circle cx="12" cy="12"
                                                r="10" /><polyline
                                                points="12 6 12 12 16 14" /></svg>
                                        Full-time
                                    </span>
                                </div>
                            </div>
                            <span className="job-apply">
                                Apply Now
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path d="M5 12h14" /><path
                                        d="M12 5l7 7-7 7" /></svg>
                            </span>
                        </a>

                        <a href="#" className="job-card">
                            <div className="job-info">
                                <h3>Product Designer</h3>
                                <div className="job-meta">
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><rect x="2" y="7"
                                                width="20" height="14" rx="2"
                                                ry="2" /><path
                                                d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                        Design
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle
                                                cx="12" cy="10" r="3" /></svg>
                                        Remote (Worldwide)
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><circle cx="12" cy="12"
                                                r="10" /><polyline
                                                points="12 6 12 12 16 14" /></svg>
                                        Full-time
                                    </span>
                                </div>
                            </div>
                            <span className="job-apply">
                                Apply Now
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path d="M5 12h14" /><path
                                        d="M12 5l7 7-7 7" /></svg>
                            </span>
                        </a>

                        <a href="#" className="job-card">
                            <div className="job-info">
                                <h3>DevOps Engineer</h3>
                                <div className="job-meta">
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><rect x="2" y="7"
                                                width="20" height="14" rx="2"
                                                ry="2" /><path
                                                d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                        Engineering
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle
                                                cx="12" cy="10" r="3" /></svg>
                                        San Francisco, CA
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><circle cx="12" cy="12"
                                                r="10" /><polyline
                                                points="12 6 12 12 16 14" /></svg>
                                        Full-time
                                    </span>
                                </div>
                            </div>
                            <span className="job-apply">
                                Apply Now
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path d="M5 12h14" /><path
                                        d="M12 5l7 7-7 7" /></svg>
                            </span>
                        </a>

                        <a href="#" className="job-card">
                            <div className="job-info">
                                <h3>Product Manager</h3>
                                <div className="job-meta">
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><rect x="2" y="7"
                                                width="20" height="14" rx="2"
                                                ry="2" /><path
                                                d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                        Product
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle
                                                cx="12" cy="10" r="3" /></svg>
                                        Remote (US)
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><circle cx="12" cy="12"
                                                r="10" /><polyline
                                                points="12 6 12 12 16 14" /></svg>
                                        Full-time
                                    </span>
                                </div>
                            </div>
                            <span className="job-apply">
                                Apply Now
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path d="M5 12h14" /><path
                                        d="M12 5l7 7-7 7" /></svg>
                            </span>
                        </a>

                        <a href="#" className="job-card">
                            <div className="job-info">
                                <h3>Content Marketing Manager</h3>
                                <div className="job-meta">
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><rect x="2" y="7"
                                                width="20" height="14" rx="2"
                                                ry="2" /><path
                                                d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                        Marketing
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle
                                                cx="12" cy="10" r="3" /></svg>
                                        Remote (Worldwide)
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><circle cx="12" cy="12"
                                                r="10" /><polyline
                                                points="12 6 12 12 16 14" /></svg>
                                        Full-time
                                    </span>
                                </div>
                            </div>
                            <span className="job-apply">
                                Apply Now
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path d="M5 12h14" /><path
                                        d="M12 5l7 7-7 7" /></svg>
                            </span>
                        </a>

                        <a href="#" className="job-card">
                            <div className="job-info">
                                <h3>Enterprise Account Executive</h3>
                                <div className="job-meta">
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><rect x="2" y="7"
                                                width="20" height="14" rx="2"
                                                ry="2" /><path
                                                d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                        Sales
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle
                                                cx="12" cy="10" r="3" /></svg>
                                        New York, NY
                                    </span>
                                    <span className="job-tag">
                                        <svg width="16" height="16"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><circle cx="12" cy="12"
                                                r="10" /><polyline
                                                points="12 6 12 12 16 14" /></svg>
                                        Full-time
                                    </span>
                                </div>
                            </div>
                            <span className="job-apply">
                                Apply Now
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path d="M5 12h14" /><path
                                        d="M12 5l7 7-7 7" /></svg>
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            {/* <!-- Team Gallery --> */}
            <section className="career-team">
                <div className="container">
                    <div className="team-header">
                        <h2>Life at Zurix</h2>
                        <p>A glimpse into our team culture and experiences</p>
                    </div>
                    <div className="team-gallery">
                        <div className="gallery-item">
                            <div className="gallery-placeholder">AK</div>
                        </div>
                        <div className="gallery-item">
                            <div className="gallery-placeholder">SM</div>
                        </div>
                        <div className="gallery-item">
                            <div className="gallery-placeholder">JC</div>
                        </div>
                        <div className="gallery-item">
                            <div className="gallery-placeholder">EP</div>
                        </div>
                        <div className="gallery-item">
                            <div className="gallery-placeholder">MR</div>
                        </div>
                        <div className="gallery-item">
                            <div className="gallery-placeholder">DL</div>
                        </div>
                        <div className="gallery-item">
                            <div className="gallery-placeholder">KT</div>
                        </div>
                        <div className="gallery-item">
                            <div className="gallery-placeholder">RB</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}
            <CtaSection
                title="Don't See the Right Role?"
                label="We're always looking for talented people. Send us your
                            resume and we'll keep you in mind for future
                            opportunities."
                buttons={[
                    {
                        label: "Send Your Resume",
                        variant: "btn btn-primary btn-lg",
                        onClick: () => navigate("/ContactPage")
                    },
                    {
                        label: "Learn About Us",
                        variant: "btn btn-secondary btn-lg",
                        onClick: () => navigate("/About")
                    },
                ]}
            />

        </>
    )
}

export default Career