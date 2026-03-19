import React from 'react'
import "../analyticsProduct/AnalyticsProduct.css"
import CtaSection from '../../component/sections/ctaSection/CtaSection'
import InfoCard from '../../component/cards/InfoCard';
import SectionTitle from '../../component/ui/SectionTitle';
import SectionSubtitle from '../../component/ui/SectionSubtitle';
import HeroTitle from '../../component/ui/HeroTitle';
import HeroDescription from '../../component/ui/HeroDescription';
import FeatureCard from '../../component/cards/FeatureCard';
import useFreeTrial from '../../hooks/useFreeTrial';
import Button from '../../component/ui/button/Button';
const AnalyticsProduct = () => {
    const handleFreeTrial = useFreeTrial();
    const analyticsFeaturesData = [
        {
            title: "Real-Time Tracking",
            description:
                "Watch clicks happen in real-time. See exactly when and where your links are being accessed as it happens.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                </svg>
            ),
        },
        {
            title: "Geographic Insights",
            description:
                "Know where your audience is. See click data broken down by country, city, and even region.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            ),
        },
        {
            title: "Device Analytics",
            description:
                "Understand how your audience accesses links. Track desktop, mobile, and tablet usage patterns.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
            ),
        },
        {
            title: "Referrer Tracking",
            description:
                "See where your traffic comes from. Identify your best performing channels and double down on what works.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            ),
        },
        {
            title: "Custom Reports",
            description:
                "Build reports that matter to you. Filter, segment, and export data in formats that fit your workflow.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
            ),
        },
        {
            title: "Goal Tracking",
            description:
                "Set performance goals and track progress. Get notified when you hit milestones or need attention.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
            ),
        },
    ];
    const metricsData = [
        {
            label: "Page Views",
            value: "2.4M",
            icon: (
                <>
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                </>
            ),
        },
        {
            label: "Unique Visitors",
            value: "847K",
            icon: (
                <>
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </>
            ),
        },
        {
            label: "Conversion Rate",
            value: "8.2%",
            icon: (
                <>
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </>
            ),
        },
    ];

    const reportsData = [
        {
            title: "Performance Reports",
            description:
                "Comprehensive reports showing click trends, engagement patterns, and ROI metrics for all your campaigns.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            ),
        },
        {
            title: "Geographic Reports",
            description:
                "Visualize your global reach with detailed maps and breakdowns by country, region, and city.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
            ),
        },
        {
            title: "Device Reports",
            description:
                "Understand your audience's device preferences with detailed browser, OS, and device type data.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            ),
        },
        {
            title: "Time-Based Reports",
            description:
                "Analyze performance by hour, day, week, or month to optimize your posting and campaign schedules.",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
            ),
        },
    ];

    return (
        <>
            {/* <!-- Hero Section --> */}
            <section className="analytics-hero">
                <div className="container">
                    <div className="analytics-hero-content">
                        <span className="analytics-hero-eyebrow">
                            <svg width="18" height="18" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                strokeWidth="2"><path d="M18 20V10" /><path
                                    d="M12 20V4" /><path d="M6 20v-6" /></svg>
                            Analytics
                        </span>
                        <HeroTitle>Understand your audience
                            with <span>powerful analytics</span></HeroTitle>
                        <HeroDescription>Get deep insights into
                            how your links perform. Track clicks, geographic data,
                            devices, referrers, and more to optimize your marketing
                            strategy.</HeroDescription>

                        <div className="analytics-hero-cta">

                            <Button label="Start Tracking for Free" variant="btn btn-primary btn-lg" onClick={handleFreeTrial} />

                            <Button label="See Features" variant="btn btn-secondary btn-lg" onClick={() => document.getElementById("features").scrollIntoView({ behavior: "smooth" })} />
                        </div>
                    </div>

                    <div className="analytics-dashboard-preview">
                        <div className="dashboard-header">
                            <div className="dashboard-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <div className="dashboard-url">Zurix.io/analytics</div>
                        </div>
                        <div className="dashboard-content">
                            <div className="stats-row">
                                <div className="stat-card">
                                    <div className="stat-card-label">Total Clicks</div>
                                    <div className="stat-card-value">124,847</div>
                                    <span className="stat-card-change positive">
                                        <svg width="12" height="12"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M18 15l-6-6-6 6" /></svg>
                                        +12.5%
                                    </span>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-card-label">Unique
                                        Visitors</div>
                                    <div className="stat-card-value">89,234</div>
                                    <span className="stat-card-change positive">
                                        <svg width="12" height="12"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M18 15l-6-6-6 6" /></svg>
                                        +8.3%
                                    </span>
                                </div>
                                <div className="stat-card">
                                    <div className="stat-card-label">Avg. CTR</div>
                                    <div className="stat-card-value">4.2%</div>
                                    <span className="stat-card-change positive">
                                        <svg width="12" height="12"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"><path
                                                d="M18 15l-6-6-6 6" /></svg>
                                        +2.1%
                                    </span>
                                </div>
                            </div>
                            <div className="chart-preview">
                                <div className="chart-header">
                                    <span className="chart-title">Clicks Over
                                        Time</span>
                                    <div className="chart-tabs">
                                        <span className="chart-tab">7D</span>
                                        <span className="chart-tab active">30D</span>
                                        <span className="chart-tab">90D</span>
                                    </div>
                                </div>
                                <div className="chart-area">
                                    <div className="chart-bar" style={{ height: "40%" }}></div>
                                    <div className="chart-bar" style={{ height: "55%" }}></div>
                                    <div className="chart-bar" style={{ height: "45%" }}></div>
                                    <div className="chart-bar" style={{ height: "70%" }}></div>
                                    <div className="chart-bar" style={{ height: "85%" }}></div>
                                    <div className="chart-bar" style={{ height: "60%" }}></div>
                                    <div className="chart-bar" style={{ height: "90%" }}></div>
                                    <div className="chart-bar" style={{ height: "75%" }}></div>
                                    <div className="chart-bar" style={{ height: "95%" }}></div>
                                    <div className="chart-bar" style={{ height: "80%" }}></div>
                                    <div className="chart-bar" style={{ height: "65%" }}></div>
                                    <div className="chart-bar" style={{ height: "100%" }}></div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Features Section --> */}
            <section id="features" className="analytics-features">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Everything you need to measure
                            success</SectionTitle>
                        <SectionSubtitle>Comprehensive analytics tools to
                            understand your audience and optimize performance</SectionSubtitle>

                    </div>

                    <div className="analytics-features-grid">
                        {analyticsFeaturesData && analyticsFeaturesData.map((item, index) => (
                            <InfoCard
                                key={index}
                                variant="analytics-feature"
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>

                </div>
            </section>

            {/* <!-- Metrics Section --> */}
            <section className="metrics-section">
                <div className="container">
                    <div className="metrics-grid">
                        <div className="metrics-content">
                            <h2>Track every metric that matters</h2>
                            <p>Get granular insights into your link performance with
                                comprehensive metrics designed to help you make
                                data-driven decisions.</p>
                            <ul className="metrics-list">
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2"><path
                                            d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
                                            points="22 4 12 14.01 9 11.01" /></svg>
                                    <div>
                                        <strong>Click-Through Rate</strong>
                                        <span>Measure engagement effectiveness
                                            across campaigns</span>
                                    </div>
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2"><path
                                            d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
                                            points="22 4 12 14.01 9 11.01" /></svg>
                                    <div>
                                        <strong>Unique vs. Total Clicks</strong>
                                        <span>Understand reach vs. repeat
                                            engagement</span>
                                    </div>
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none"
                                        stroke="currentColor" strokeWidth="2"><path
                                            d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline
                                            points="22 4 12 14.01 9 11.01" /></svg>
                                    <div>
                                        <strong>Peak Performance Times</strong>
                                        <span>Discover when your audience is most
                                            active</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="metrics-visual">
                            {metricsData.map((metric) => (
                                <div className="metric-card" key={metric.label}>
                                    <div className="metric-icon">
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            {metric.icon}
                                        </svg>
                                    </div>

                                    <div className="metric-info">
                                        <div className="metric-label">{metric.label}</div>
                                        <div className="metric-value">{metric.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* <!-- Reports Section --> */}
            <section id="reports" className="reports-section">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Generate insights with powerful reports</SectionTitle>
                        <SectionSubtitle>Create custom reports to share
                            with stakeholders and prove the value of your
                            campaigns</SectionSubtitle>
                    </div>
                    <div className="reports-grid">
                        {reportsData.map((report, index) => (
                            <FeatureCard
                                key={index}
                                icon={report.icon}
                                title={report.title}
                                variant="report"
                            >
                                {report.description}
                            </FeatureCard>
                        ))}
                    </div>


                </div>
            </section>

            {/* <!-- Integration Section --> */}
            <section className="integration-section">
                <div className="container">
                    <div className="integration-grid">
                        <div className="integration-content">
                            <SectionTitle>Integrate with your favorite tools</SectionTitle>
                            <SectionSubtitle>Connect Zurix Analytics with your existing
                                marketing stack. Export data, set up webhooks, or
                                use our API for custom integrations.</SectionSubtitle>

                            <div className="integration-logos">
                                <div className="integration-logo">
                                    <svg viewBox="0 0 24 24"
                                        fill="currentColor"><path
                                            d="M22.46 6c-.85.38-1.78.64-2.75.76 1-.6 1.76-1.55 2.12-2.68-.93.55-1.96.95-3.06 1.17-.88-.94-2.13-1.53-3.51-1.53-2.66 0-4.81 2.16-4.81 4.81 0 .38.04.75.13 1.1-4-.2-7.58-2.11-9.96-5.02-.42.72-.66 1.56-.66 2.46 0 1.68.85 3.16 2.14 4.02-.79-.02-1.53-.24-2.18-.6v.06c0 2.35 1.67 4.31 3.88 4.76-.4.1-.83.16-1.27.16-.31 0-.62-.03-.92-.08.63 1.96 2.45 3.39 4.61 3.43-1.69 1.32-3.83 2.1-6.15 2.1-.4 0-.8-.02-1.19-.07 2.19 1.4 4.78 2.22 7.57 2.22 9.07 0 14.02-7.52 14.02-14.02 0-.21 0-.42-.01-.63.96-.69 1.79-1.56 2.45-2.55z" /></svg>
                                </div>
                                <div className="integration-logo">
                                    <svg viewBox="0 0 24 24"
                                        fill="currentColor"><path
                                            d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg>
                                </div>
                                <div className="integration-logo">
                                    <svg viewBox="0 0 24 24"
                                        fill="currentColor"><path
                                            d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                                </div>
                                <div className="integration-logo">
                                    <svg viewBox="0 0 24 24"
                                        fill="currentColor"><path
                                            d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z" /></svg>
                                </div>
                                <div className="integration-logo">
                                    <svg viewBox="0 0 24 24"
                                        fill="currentColor"><path
                                            d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg>
                                </div>
                                <div className="integration-logo">
                                    <svg viewBox="0 0 24 24"
                                        fill="currentColor"><path
                                            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                </div>
                            </div>
                        </div>
                        <div className="integration-visual">
                            <div className="code-block">
                                <pre>
                                    <code
                                        dangerouslySetInnerHTML={{
                                            __html: `
<span class="keyword">fetch</span>(<span class="string">'https://api.Zurix.io/analytics'</span>, {
  <span class="property">method</span>: <span class="string">'GET'</span>,
  <span class="property">headers</span>: {
    <span class="string">'Authorization'</span>: <span class="string">'Bearer YOUR_API_KEY'</span>,
    <span class="string">'Content-Type'</span>: <span class="string">'application/json'</span>
  }
})
  .<span class="keyword">then</span>(response => response.json())
  .<span class="keyword">then</span>(data => {
    console.log(<span class="string">'Clicks:'</span>, data.totalClicks);
    console.log(<span class="string">'Visitors:'</span>, data.uniqueVisitors);
  });
          `,
                                        }}
                                    />
                                </pre>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* <!-- CTA Section --> */}

            <CtaSection
                title="Start tracking your performance today"
                label="Join thousands of marketers who use Zurix Analytics to make data-driven decisions and grow their
                            business."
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

export default AnalyticsProduct