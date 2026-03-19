import "../homePage/HomePage.css"
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Button from "../../component/ui/button/Button";
import useFreeTrial from "../../hooks/useFreeTrial";
import CtaSection from "../../component/sections/ctaSection/CtaSection";
import InfoCard from "../../component/cards/InfoCard";
import SectionTitle from "../../component/ui/SectionTitle";
import SectionSubtitle from "../../component/ui/SectionSubtitle";
import HeroTitle from "../../component/ui/HeroTitle";
import HeroDescription from "../../component/ui/HeroDescription";
import InputField from "../../component/form/input/Input";
const HomePage = () => {
  const handleFreeTrial = useFreeTrial();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const target = location.state?.scrollTo;
    if (!target) return;

    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView(); // instant jump
    }
  }, [location.key]); //  IMPORTANT


  const featuresData = [
    {
      title: "Lightning Fast",
      description:
        "Shorten links in 3 clicks or fewer. Our streamlined interface gets you from URL to short link instantly.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
    },
    {
      title: "Advanced Analytics",
      description:
        "Track clicks, geographic data, device types, and referral sources with beautiful, interactive charts.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3v18h18" />
          <path d="M7 16l4-4 4 4 6-6" />
        </svg>
      ),
    },
    {
      title: "Custom Domains",
      description:
        "Brand your links with your own domain. Build trust and recognition with every click.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
    },
    {
      title: "Custom Slugs",
      description:
        "Create memorable, branded short links with custom slugs that reflect your content.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      title: "Link Security",
      description:
        "Password protection, expiration dates, and click limits keep your links secure and controlled.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
    },
    {
      title: "Team Collaboration",
      description:
        "Share links with your team, manage permissions, and collaborate on campaigns together.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
  ];
  const productsData = [
    {
      title: "URL Shortener",
      description:
        "Create short, branded links that are easy to share and track. Customize slugs, set expiration dates, and more.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      ),
      navigate: "/Home"
    },
    {
      title: "QR Code Generator",
      description:
        "Generate custom, trackable QR codes with your branding. Perfect for print materials, packaging, and offline campaigns.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <path d="M14 14h7v7h-7z" />
        </svg>
      ),
      navigate: "/QrCodes"
    },
    {
      title: "Custom Domains",
      description:
        "Use your own branded domain for short links. Build trust, increase click rates, and strengthen your brand identity.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      navigate: "/CustomDomains"
    },
    {
      title: "Landing Pages",
      description:
        "Create beautiful, mobile-optimized landing pages and link-in-bio pages without any coding knowledge.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      ),
      navigate: "/LandingPage"
    },
    {
      title: "Analytics",
      description:
        "Get deep insights into link performance with real-time tracking, geographic data, device info, and custom reports.",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 20V10" />
          <path d="M12 20V4" />
          <path d="M6 20v-6" />
        </svg>
      ),
      navigate: "/AnalyticsProduct"
    },
  ];
  const solutionsData = [
    {
      title: "E-Commerce",
      description:
        "Drive sales with trackable product links, campaign-specific URLs, and detailed conversion tracking for your online store.",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
      ),
      navigate: "/Ecommerce"
    },
    {
      title: "Agents Aggregation",
      description:
        "Manage links across multiple agents and affiliates with centralized tracking, reporting, and performance monitoring.",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      navigate: "/AgentsAggregation"
    },
    {
      title: "Financial Services",
      description:
        "Secure, compliant link management for financial institutions with advanced security features and audit trails.",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
      navigate: "/Financial"
    },
  ];
  return (
    <>
      {/* <!-- Hero Section --> */}
      <section id="shortener" className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              Trusted by 50,000+ businesses
            </span>
            <HeroTitle as="h1" variant="hero-title">Shorten Links. <span>Track
              Performance.</span> Build Your Brand.</HeroTitle>
            <HeroDescription as="p" variant="hero-description"> Professional link shortening with powerful analytics,
              custom domains, QR codes, and landing pages.
              Everything you need to optimize your link strategy in
              one platform.</HeroDescription>

            <div className="hero-cta">
              <Button label="Start Free Trial" variant="btn btn-primary btn-lg" onClick={handleFreeTrial} />

              <Button label="Explore Products" variant="btn btn-secondary btn-lg" onClick={() => document.getElementById("products").scrollIntoView({ behavior: "smooth" })} />
            </div>
          </div>
          <div className="hero-visual">
            <div className="dashboard-preview">
              <div className="preview-header">
                <div className="preview-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="preview-url">Zurix.io/dashboard</div>
              </div>
              <div className="preview-content">
                <div className="preview-shorten-box">
                  <input type="text" placeholder="Paste your long URL here..."
                  />
                  <button className="btn btn-primary">Shorten</button>
                </div>
                <div className="preview-result">
                  <div className="result-item">
                    <span className="result-label">Short
                      Link:</span>
                    <span className="result-value">Zurix.io/abc123</span>
                    <button className="copy-btn">Copy</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">10M+</div>
            <div className="stat-label">Links Created</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50K+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
        </div>
      </section>
      {/* //  < !--Products Section-- > */}
      <section id="products" className="products-section">
        <div className="container">
          <div className="section-header">
            <SectionTitle>The Complete Link Management
              Platform</SectionTitle>
            <SectionSubtitle>Everything you need to create,
              manage, and track your links in one powerful
              platform</SectionSubtitle>
          </div>

          <div className="products-grid">
            {productsData && productsData.map((product, index) => {
              return (
                <InfoCard
                  key={index}
                  variant="product"
                  icon={product.icon}
                  title={product.title}
                  description={product.description}
                  linkText="Learn more"
                  linkTo={product.navigate}
                  linkIcon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14" />
                      <path d="M12 5l7 7-7 7" />
                    </svg>
                  }
                />
              );
            })}
          </div>
        </div>
      </section>
      {/* <!-- Features Section --> */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <SectionTitle as="h2" variant="section-title">
              Everything You Need to Manage Links
            </SectionTitle>

            <SectionSubtitle as="p" variant="section-subtitle">Powerful features designed for
              businesses and professionals</SectionSubtitle>
          </div>
          <div className="features-grid">
            {featuresData && featuresData.map((feature, index) => (
              <InfoCard key={index} variant="feature" icon={feature.icon} title={feature.title} description={feature.description} />
            ))}
          </div>
        </div>
      </section>

      {/* <!-- Solutions Section --> */}
      <section id="solutions" className="solutions-section">
        <div className="container">
          <div className="section-header">
            <SectionTitle variant="section-title">Solutions for Every Industry</SectionTitle>
            <SectionSubtitle variant="section-subtitle">Tailored link management
              solutions for your specific business needs</SectionSubtitle>
          </div>

          <div className="solutions-grid">
            {solutionsData.map((solution, index) => (
              <InfoCard
                key={index}
                variant="solution"
                icon={solution.icon}
                linkTo={solution.navigate}
                title={solution.title}
                description={solution.description}
              />
            ))}
          </div>

        </div>
      </section>
      {/* <!-- QR Codes Promo Section --> */}
      <section className="promo-section alt">
        <div className="container">
          <div className="promo-grid">
            <div className="promo-content">
              <span className="promo-badge">QR Codes</span>
              <SectionTitle>Bridge Offline & Online Experiences</SectionTitle>
              <SectionSubtitle>Create custom, trackable QR codes that connect your
                physical marketing to your digital presence. Perfect
                for print materials, packaging, and events.</SectionSubtitle>

              <ul className="promo-features">
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Custom colors and branding
                </li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Real-time scan analytics
                </li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Multiple download formats
                </li>
              </ul>
              <Button label="Explore QR Codes" variant="btn btn-primary" onClick={() => navigate("/QrCodes")} />
            </div>
            <div className="promo-visual">
              <div className="promo-card">
                <svg viewBox="0 0 200 200" fill="none"
                  style={{ "width": "100%", "maxWidth": "250px", "margin": "0 auto", "display": "block" }}>
                  <rect width="200" height="200" rx="16" fill="white" />
                  <rect x="20" y="20" width="50" height="50" fill="#ff5b3c" />
                  <rect x="30" y="30" width="30" height="30" fill="white" />
                  <rect x="38" y="38" width="14" height="14" fill="#ff5b3c" />
                  <rect x="130" y="20" width="50" height="50" fill="#ff5b3c" />
                  <rect x="140" y="30" width="30" height="30" fill="white" />
                  <rect x="148" y="38" width="14" height="14" fill="#ff5b3c" />
                  <rect x="20" y="130" width="50" height="50" fill="#ff5b3c" />
                  <rect x="30" y="140" width="30" height="30" fill="white" />
                  <rect x="38" y="148" width="14" height="14" fill="#ff5b3c" />
                  <rect x="80" y="80" width="40" height="40" rx="8" fill="#ff5b3c" />
                  <path d="M92 100L96 96M108 96L104 100M96 96L104 100M96 96L92 92M104 100L108 104"
                    stroke="white" strokeWidth="3" strokeLinecap="round" />
                  <rect x="80" y="20" width="10" height="10" fill="#ff5b3c" />
                  <rect x="95" y="20" width="10" height="10" fill="#ff5b3c" />
                  <rect x="110" y="20" width="10" height="10" fill="#ff5b3c" />
                  <rect x="130" y="80" width="10" height="10" fill="#ff5b3c" />
                  <rect x="150" y="80" width="10" height="10" fill="#ff5b3c" />
                  <rect x="170" y="80" width="10" height="10" fill="#ff5b3c" />
                  <rect x="130" y="130" width="10" height="10" fill="#ff5b3c" />
                  <rect x="150" y="150" width="10" height="10" fill="#ff5b3c" />
                  <rect x="170" y="170" width="10" height="10" fill="#ff5b3c" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section >
      {/* <!-- Landing Pages Promo Section --> */}
      < section className="promo-section" >
        <div className="container">
          <div className="promo-grid reverse">
            <div className="promo-content">
              <span className="promo-badge">Landing Pages</span>
              <SectionTitle>Create Beautiful Link-in-Bio Pages</SectionTitle>
              <SectionSubtitle>Build stunning, mobile-optimized landing pages in minutes without any
                coding. Perfect for creators, influencers, and businesses.</SectionSubtitle>


              <ul className="promo-features">
                <li>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Drag &amp; drop builder
                </li>

                <li>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Custom branding &amp; themes
                </li>

                <li>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Built-in analytics
                </li>
              </ul>

              <Button label="Explore Landing Pages" variant="btn btn-primary" onClick={() => navigate("/LandingPage")} />


            </div>

            <div className="promo-visual">
              <div
                className="promo-card"
                style={{
                  background:
                    "linear-gradient(135deg, #ff5b3c 0%, #e84a2c 100%)",
                  padding: "var(--spacing-6)",
                  borderRadius: "var(--border-radius-xl)",
                  color: "white",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: "white",
                    borderRadius: "50%",
                    margin: "0 auto var(--spacing-4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ff5b3c"
                    strokeWidth="2"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>

                <h3
                  style={{
                    fontSize: "var(--font-size-lg)",
                    marginBottom: "var(--spacing-2)",
                  }}
                >
                  @YourBrand
                </h3>

                <p
                  style={{
                    fontSize: "var(--font-size-sm)",
                    opacity: 0.9,
                    marginBottom: "var(--spacing-4)",
                  }}
                >
                  Creator • Entrepreneur
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "var(--spacing-2)",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(255,255,255,0.2)",
                      padding: "var(--spacing-3)",
                      borderRadius: "var(--border-radius-md)",
                      fontSize: "var(--font-size-sm)",
                    }}
                  >
                    🛒 Shop My Products
                  </div>

                  <div
                    style={{
                      background: "rgba(255,255,255,0.2)",
                      padding: "var(--spacing-3)",
                      borderRadius: "var(--border-radius-md)",
                      fontSize: "var(--font-size-sm)",
                    }}
                  >
                    📺 Watch Latest Video
                  </div>

                  <div
                    style={{
                      background: "rgba(255,255,255,0.2)",
                      padding: "var(--spacing-3)",
                      borderRadius: "var(--border-radius-md)",
                      fontSize: "var(--font-size-sm)",
                    }}
                  >
                    📧 Subscribe
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section >
      {/* <!-- Analytics Preview --> */}
      < section id="analytics" className="analytics-preview" >
        <div className="container">
          <div className="section-header">
            <SectionTitle>Powerful Analytics at Your Fingertips</SectionTitle>
            <SectionSubtitle>  Make data-driven decisions with comprehensive link performance insights</SectionSubtitle>
          </div>
          <div className="analytics-demo">
            <div className="analytics-card">
              <div className="analytics-header">
                <h3>Link Performance Overview</h3>
                <select className="period-select">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                </select>
              </div>

              <div className="chart-container">
                <div className="main-chart-placeholder">
                  <div className="chart-bars">
                    <div className="bar" style={{ height: "60%" }}></div>
                    <div className="bar" style={{ height: "80%" }}></div>
                    <div className="bar" style={{ height: "45%" }}></div>
                    <div className="bar" style={{ height: "90%" }}></div>
                    <div className="bar" style={{ height: "70%" }}></div>
                    <div className="bar" style={{ height: "85%" }}></div>
                    <div className="bar" style={{ height: "65%" }}></div>
                  </div>
                </div>
              </div>

              <div className="analytics-stats">
                <div className="stat-box">
                  <div className="stat-value">12,543</div>
                  <div className="stat-label">Total Clicks</div>
                </div>

                <div className="stat-box">
                  <div className="stat-value">1,792</div>
                  <div className="stat-label">Unique Visitors</div>
                </div>

                <div className="stat-box">
                  <div className="stat-value">14.3%</div>
                  <div className="stat-label">Conversion Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section >
      {/* <!-- Pricing Section --> */}
      < section id="pricing" className="pricing" >
        <div className="container">
          <div className="section-header">
            <SectionTitle>Simple, Transparent Pricing</SectionTitle>
            <SectionSubtitle> Choose the plan that fits your needs</SectionSubtitle>
          </div>

          <div className="pricing-grid">
            {/* Free Plan */}
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Free</h3>
                <div className="pricing-price">
                  <span className="price">$0</span>
                  <span className="period">/month</span>
                </div>
              </div>

              <ul className="pricing-features">
                <li>✓ 100 links/month</li>
                <li>✓ Basic analytics</li>
                <li>✓ 1 QR code</li>
                <li>✓ Standard support</li>
              </ul>

              <Button label=" Get Started" variant="btn btn-secondary btn-full" onClick={handleFreeTrial} />



            </div>

            {/* Business Plan */}
            <div className="pricing-card featured">
              <div className="pricing-badge">Most Popular</div>

              <div className="pricing-header">
                <h3>Business</h3>
                <div className="pricing-price">
                  <span className="price">$29</span>
                  <span className="period">/month</span>
                </div>
              </div>

              <ul className="pricing-features">
                <li>✓ Unlimited links</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Unlimited QR codes</li>
                <li>✓ 5 custom domains</li>
                <li>✓ 10 landing pages</li>
                <li>✓ Priority support</li>
              </ul>
              <Button label="Start Free Trial" variant="btn btn-primary btn-full" onClick={handleFreeTrial} />
            </div>

            {/* Enterprise Plan */}
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Enterprise</h3>
                <div className="pricing-price">
                  <span className="price">Custom</span>
                </div>
              </div>

              <ul className="pricing-features">
                <li>✓ Everything in Business</li>
                <li>✓ Unlimited domains</li>
                <li>✓ Team collaboration</li>
                <li>✓ API access</li>
                <li>✓ Dedicated support</li>
                <li>✓ Custom integrations</li>
              </ul>

              <Button label="Contact Sales" variant="btn btn-secondary btn-full" onClick={handleFreeTrial} />


            </div>
          </div>
        </div>
      </section >
      {/* contact section */}
      < section id="contact" className="contact-section" >
        <div className="container">
          <div className="home-contact-grid ">
            <div className="contact-content">
              <SectionTitle variant="section-title  section-title--white">Get In Touch</SectionTitle>
              <SectionSubtitle></SectionSubtitle>
              <p>
                Have questions about our products or need a custom solution? Our team
                is here to help you find the perfect link management solution for your
                business.
              </p>

              <ul className="contact-features">
                <li>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Personalized product demo
                </li>

                <li>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Custom pricing for enterprise
                </li>

                <li>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  24/7 dedicated support
                </li>

                <li>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Custom integrations available
                </li>
              </ul>
            </div>

            <div className="contact-form-card">
              <h3>Send us a message</h3>

              <form className="form-stack">
                <InputField
                  label="Full Name"
                  id="fullName"
                  placeholder="John Doe"
                />

                <InputField
                  label="Work Email"
                  id="workEmail"
                  type="email"
                  placeholder="john@company.com"
                />

                <InputField
                  label="Company"
                  id="company"
                  placeholder="Your Company"
                />

                {/* Textarea stays as-is (InputField sirf input ke liye hai) */}
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-input"
                    rows={4}
                    placeholder="Tell us about your needs..."
                  />
                </div>

                <Button
                  label="Send Message"
                  type="submit"
                  variant="btn btn-primary btn-full"
                />
              </form>

            </div>
          </div>
        </div>
      </section >
      {/* cta-section */}

      <CtaSection
        title="Ready to Get Started?"
        label="Join thousands of businesses using Zurix to optimize their link strategy"
        buttons={[
          {
            label: "Start Free Trial",
            variant: "btn btn-primary btn-lg",
            onClick: handleFreeTrial
          },
        ]}
      />

    </>
  )
}

export default HomePage;
