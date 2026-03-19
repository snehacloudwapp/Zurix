import { Link } from "react-router-dom";
import useFreeTrial from "../../hooks/useFreeTrial";

import Button from "../../component/ui/button/Button";
import "../qrCodes/QrCodes.css"
import CtaSection from "../../component/sections/ctaSection/CtaSection";
import { useState } from "react";
import SectionTitle from "../../component/ui/SectionTitle";
import HeroTitle from "../../component/ui/HeroTitle";
import HeroDescription from "../../component/ui/HeroDescription";
import SectionSubtitle from "../../component/ui/SectionSubtitle";
const QrCodes = () => {
    const faqs = [
        {
            question: "What is a QR Code?",
            answer: `A QR Code (Quick Response Code) is a type of
    barcode that people can scan using their
    smartphone cameras to quickly access information
    via URL—product information, contact details,
    menus, and other helpful resources! Due to their
    convenience and versatility, QR Codes are widely
    used to personalize marketing campaigns, improve
    product packaging, promote events, and share
    tracking information.`
        },
        {
            question: "How can I create a QR Code with Zurix?",
            answer: `Creating a QR Code with Zurix is quick and
    simple. Sign up for or sign into your Zurix
    account, go to "Create new" and select
    "QR Code", enter the destination URL for the
    information you'd like to encode, customize your
    QR Code style, colors, and branding, then select
    "Create your code" and download in JPEG, PNG, or
    SVG format.`
        },
        {
            question: "What types of content can I link to with a QR Code?",
            answer: `Zurix QR Codes can link to anything with a
    URL attached. This means you can create
    customized QR Codes that link to specific web
    pages, digital experiences, PDFs hosted on
    websites, and promotional content. Use them on
    product packaging, order confirmations, SMS
    campaigns, digital posters, social media,
    billboards, and more.`
        },
        {
            question: "Can I customize the design of my QR Code?",
            answer: `Yes! It's easy to customize the look of your QR
    Code with Zurix's QR Code generator. You can
    customize colors and gradients, dot patterns,
    frames, corners, brand logos (or custom images),
    and accompanying text. Some features are only
    included in paid plans.`
        },
        {
            question: "Do Zurix QR Codes ever expire?",
            answer: `Zurix QR Codes will never expire. They will
    only stop working if you delete the link you
    used to generate the QR Code. If you ever want
    to change the URL of an existing QR Code, you
    can redirect it with our paid plans.`
        },
        {
            question: "How many times can a QR Code be scanned?",
            answer: `As many times as you'd like! No matter which
    Zurix plan you sign up for, all QR Codes can
    be scanned an unlimited number of times. This
    accessibility makes them suitable for both
    large-scale and small-scale campaigns.`
        },
        {
            question: "How can I track the performance of my QR Codes?",
            answer: `Zurix provides a built-in dashboard with all
    the information you'll need. For every QR Code
    you create, you can track total scans, scan data
    history, scans by day, scans by location, scans
    by browser, and scans by operating system.`
        }
    ];


    const handleFreeTrial = useFreeTrial();
    const [openFaq, setOpenFaq] = useState(null);
    const toggleFAQ = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <>
            {/* Hero Section */}
            <section className="qr-hero">
                <div className="container">
                    <div className="qr-hero-content">
                        <div className="qr-hero-eyebrow">
                            <svg width="16" height="16" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="7" height="7" />
                                <rect x="14" y="3" width="7" height="7" />
                                <rect x="14" y="14" width="7" height="7" />
                                <rect x="3" y="14" width="7" height="7" />
                            </svg>
                            QR Code Generator
                        </div>
                        <HeroTitle as="h1" variant="qr-hero-title hero-title ">
                            Create customizable, trackable
                            <span> QR Codes</span> instantly</HeroTitle>

                        <HeroDescription variant="qr-hero-description hero-description">Generate custom QR Codes in seconds, share them with
                            your audience, and instantly access your scan data—all
                            inside the Zurix platform.</HeroDescription>

                        <div className="qr-hero-cta">
                            <Button label="Get Started Free" variant="btn btn-primary btn-lg" onClick={handleFreeTrial} />

                            <Button label="See How  It Works" variant="btn btn-secondary btn-lg" onClick={() => document.getElementById("demo").scrollIntoView({ behavior: "smooth" })} />

                        </div>
                        <div className="trust-badges">
                            <div className="trust-badge">
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                                Unlimited Scans
                            </div>
                            <div className="trust-badge">
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                                Custom Branding
                            </div>
                            <div className="trust-badge">
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                                Real-time Analytics
                            </div>
                        </div>
                    </div>
                    <div className="qr-hero-visual">
                        <div className="qr-dashboard-preview">
                            <div className="qr-preview-header">
                                <div className="qr-preview-dots">
                                    <span></span><span></span><span></span>
                                </div>
                                <div
                                    className="qr-preview-url">Zurix.io/dashboard/qr-codes</div>
                            </div>
                            <div className="qr-preview-content">
                                <div className="qr-preview-grid">
                                    <div className="qr-preview-form">
                                        <div>
                                            <label>Destination URL</label>
                                            <input type="text"
                                                value="https://yourwebsite.com/promo"
                                                readOnly />
                                        </div>
                                        <div>
                                            <label>QR Code Name</label>
                                            <input type="text"
                                                value="Summer Campaign 2026"
                                                readOnly />
                                        </div>
                                    </div>
                                    <div className="qr-preview-display">
                                        <div className="qr-code-visual">
                                            <svg viewBox="0 0 100 100" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                {/* <!-- QR Code Pattern --> */}
                                                <rect width="100" height="100"
                                                    fill="white" />
                                                {/* <!-- Position Detection Patterns --> */}
                                                <rect x="5" y="5" width="25"
                                                    height="25" fill="#ff5b3c" />
                                                <rect x="10" y="10" width="15"
                                                    height="15" fill="white" />
                                                <rect x="13" y="13" width="9"
                                                    height="9" fill="#ff5b3c" />

                                                <rect x="70" y="5" width="25"
                                                    height="25" fill="#ff5b3c" />
                                                <rect x="75" y="10" width="15"
                                                    height="15" fill="white" />
                                                <rect x="78" y="13" width="9"
                                                    height="9" fill="#ff5b3c" />

                                                <rect x="5" y="70" width="25"
                                                    height="25" fill="#ff5b3c" />
                                                <rect x="10" y="75" width="15"
                                                    height="15" fill="white" />
                                                <rect x="13" y="78" width="9"
                                                    height="9" fill="#ff5b3c" />

                                                {/* <!-- Data Modules --> */}
                                                <rect x="35" y="5" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="45" y="5" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="55" y="5" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="35" y="15" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="50" y="15" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="60" y="15" width="5"
                                                    height="5" fill="#ff5b3c" />

                                                <rect x="5" y="35" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="15" y="35" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="25" y="35" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="5" y="45" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="20" y="45" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="5" y="55" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="15" y="55" width="5"
                                                    height="5" fill="#ff5b3c" />

                                                <rect x="35" y="35" width="30"
                                                    height="30" rx="4"
                                                    fill="#ff5b3c" />
                                                <rect x="40" y="40" width="20"
                                                    height="20" rx="2"
                                                    fill="white" />
                                                <path
                                                    d="M45 50L48 47M55 47L52 50M48 47L52 50M48 47L45 44M52 50L55 53"
                                                    stroke="#ff5b3c"
                                                    strokeWidth="2"
                                                    strokeLinecap="round" />

                                                <rect x="70" y="35" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="80" y="35" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="90" y="35" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="75" y="45" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="85" y="45" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="70" y="55" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="90" y="55" width="5"
                                                    height="5" fill="#ff5b3c" />

                                                <rect x="35" y="70" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="45" y="70" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="60" y="70" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="40" y="80" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="55" y="80" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="35" y="90" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="50" y="90" width="5"
                                                    height="5" fill="#ff5b3c" />

                                                <rect x="70" y="70" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="85" y="70" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="75" y="80" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="90" y="80" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="70" y="90" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="80" y="90" width="5"
                                                    height="5" fill="#ff5b3c" />
                                                <rect x="90" y="90" width="5"
                                                    height="5" fill="#ff5b3c" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* --QR Code Generator Section-- */}
            < section id="demo" className="qr-generator-section" >
                <div className="container">
                    <div className="qr-generator-card">
                        <div className="qr-generator-header">
                            <h2>Create a Free QR Code</h2>
                            <p>Customize and generate your QR Code in seconds</p>
                        </div>
                        <div className="qr-generator-body">
                            <div className="qr-input-section">
                                <div className="qr-input-group">
                                    <label>1. Enter your URL destination</label>
                                    <input type="url"
                                        placeholder="https://yourwebsite.com"
                                        id="qrUrl" />
                                </div>

                                <div className="qr-style-options">
                                    <h3>2. Select a style (optional)</h3>
                                    <p
                                        style={{
                                            fontSize: "var(--fontSize-sm)",
                                            color: "var(--color-text-tertiary)",
                                            marginBottom: "var(--spacing-3)"
                                        }}
                                    >
                                        Pattern
                                    </p>

                                    <div className="qr-pattern-options">
                                        <div className="pattern-option active"
                                            data-pattern="rounded">
                                            <svg width="24" height="24"
                                                viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <rect x="3" y="3" width="6"
                                                    height="6" rx="2" />
                                                <rect x="15" y="3" width="6"
                                                    height="6" rx="2" />
                                                <rect x="3" y="15" width="6"
                                                    height="6" rx="2" />
                                                <rect x="12" y="12" width="4"
                                                    height="4" rx="1" />
                                            </svg>
                                        </div>
                                        <div className="pattern-option"
                                            data-pattern="square">
                                            <svg width="24" height="24"
                                                viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <rect x="3" y="3" width="6"
                                                    height="6" />
                                                <rect x="15" y="3" width="6"
                                                    height="6" />
                                                <rect x="3" y="15" width="6"
                                                    height="6" />
                                                <rect x="12" y="12" width="4"
                                                    height="4" />
                                            </svg>
                                        </div>
                                        <div className="pattern-option"
                                            data-pattern="dots">
                                            <svg width="24" height="24"
                                                viewBox="0 0 24 24"
                                                fill="currentColor">
                                                <circle cx="6" cy="6" r="3" />
                                                <circle cx="18" cy="6" r="3" />
                                                <circle cx="6" cy="18" r="3" />
                                                <circle cx="14" cy="14" r="2" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="qr-style-options">
                                    <h3>3. Choose your color (optional)</h3>
                                    <div className="qr-color-options">
                                        <div className="color-option black active"
                                            data-color="#000000"></div>
                                        <div className="color-option red"
                                            data-color="#ef4444"></div>
                                        <div className="color-option orange"
                                            data-color="#f97316"></div>
                                        <div className="color-option green"
                                            data-color="#22c55e"></div>
                                        <div className="color-option sky"
                                            data-color="#ff5b3c"></div>
                                        <div className="color-option blue"
                                            data-color="#3b82f6"></div>
                                        <div className="color-option purple"
                                            data-color="#a855f7"></div>
                                        <div className="color-option pink"
                                            data-color="#ec4899"></div>
                                    </div>
                                </div>

                                <div className="qr-plan-features">
                                    <h4>Sign up for free. Your free plan
                                        includes:</h4>
                                    <ul>
                                        <li>
                                            <svg width="16" height="16"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            5 QR Codes/month
                                        </li>
                                        <li>
                                            <svg width="16" height="16"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            Unlimited QR Code scans
                                        </li>
                                        <li>
                                            <svg width="16" height="16"
                                                viewBox="0 0 24 24" fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            QR Code customizations
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div className="qr-preview-section">
                                <div className="qr-preview-box">
                                    <svg viewBox="0 0 100 100" fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        id="qrPreview">
                                        <rect width="100" height="100"
                                            fill="white" />
                                        <rect x="5" y="5" width="25" height="25"
                                            fill="currentColor" />
                                        <rect x="10" y="10" width="15" height="15"
                                            fill="white" />
                                        <rect x="13" y="13" width="9" height="9"
                                            fill="currentColor" />
                                        <rect x="70" y="5" width="25" height="25"
                                            fill="currentColor" />
                                        <rect x="75" y="10" width="15" height="15"
                                            fill="white" />
                                        <rect x="78" y="13" width="9" height="9"
                                            fill="currentColor" />
                                        <rect x="5" y="70" width="25" height="25"
                                            fill="currentColor" />
                                        <rect x="10" y="75" width="15" height="15"
                                            fill="white" />
                                        <rect x="13" y="78" width="9" height="9"
                                            fill="currentColor" />
                                        <rect x="35" y="5" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="45" y="5" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="55" y="5" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="35" y="15" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="50" y="15" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="60" y="15" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="35" y="35" width="30" height="30"
                                            rx="4" fill="currentColor" />
                                        <rect x="40" y="40" width="20" height="20"
                                            rx="2" fill="white" />
                                        <text x="50" y="54" textAnchor="middle"
                                            fontSize="10" fill="currentColor"
                                            fontWeight="bold">LS</text>
                                        <rect x="70" y="70" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="85" y="70" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="75" y="80" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="90" y="80" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="70" y="90" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="80" y="90" width="5" height="5"
                                            fill="currentColor" />
                                        <rect x="90" y="90" width="5" height="5"
                                            fill="currentColor" />
                                    </svg>
                                </div>
                                <p className="qr-preview-note"><strong>Note:</strong>
                                    This is a preview. Sign up to download your
                                    customized QR Code!</p>
                                <Button variant="btn btn-primary btn-full" label="Create Your QR Code" onClick={handleFreeTrial} />
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* <!--Features Section-- > */}
            < section className="qr-features" >
                <div className="container">
                    <div className="section-header">
                        <SectionTitle >Use your QR Codes to demand
                            attention and inspire action</SectionTitle>
                        <SectionSubtitle>Quickly generate QR Codes that
                            stand out, feel on brand, and connect with your
                            audience.</SectionSubtitle>
                    </div>
                    <div className="qr-features-grid">
                        <div className="qr-feature-card">
                            <div className="qr-feature-visual">
                                <div className="feature-illustration">
                                    <svg width="200" height="160"
                                        viewBox="0 0 200 160" fill="none">
                                        <rect x="20" y="20" width="60" height="60"
                                            rx="8" fill="#e0f2fe" />
                                        <rect x="30" y="30" width="40" height="40"
                                            rx="4" fill="#ff5b3c" />
                                        <rect x="120" y="20" width="60" height="60"
                                            rx="8" fill="#e0f2fe" />
                                        <rect x="130" y="30" width="40" height="40"
                                            rx="4" fill="#ff5b3c" />
                                        <rect x="20" y="90" width="60" height="60"
                                            rx="8" fill="#e0f2fe" />
                                        <rect x="30" y="100" width="40" height="40"
                                            rx="4" fill="#ff5b3c" />
                                        <rect x="120" y="90" width="60" height="60"
                                            rx="8" fill="#fef3c7" />
                                        <circle cx="150" cy="120" r="20"
                                            fill="#f59e0b" />
                                        <path d="M143 120l5 5 10-10" stroke="white"
                                            strokeWidth="3" strokeLinecap="round"
                                            strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                            <h3>Customizable for Every Occasion</h3>
                            <p>Create a custom QR Code for every occasion—from
                                events to product launches—so you can conveniently
                                share key content.</p>
                            <ul className="qr-feature-bullets">
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Brand colors and logo integration
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Multiple patterns and styles
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Custom frames and borders
                                </li>
                            </ul>
                        </div>

                        <div className="qr-feature-card">
                            <div className="qr-feature-visual">
                                <div className="feature-illustration">
                                    <svg width="200" height="160"
                                        viewBox="0 0 200 160" fill="none">
                                        <rect x="20" y="40" width="160" height="100"
                                            rx="8" fill="#f8fafc" stroke="#e5e5e5"
                                            strokeWidth="2" />
                                        <rect x="35" y="60" width="50" height="8"
                                            rx="2" fill="#ff5b3c" />
                                        <rect x="35" y="75" width="80" height="4"
                                            rx="2" fill="#d4d4d4" />
                                        <rect x="35" y="85" width="60" height="4"
                                            rx="2" fill="#d4d4d4" />
                                        <rect x="35" y="100" width="30" height="25"
                                            rx="4" fill="#dcfce7" />
                                        <text x="50" y="118" textAnchor="middle"
                                            fontSize="12" fill="#22c55e"
                                            fontWeight="bold">+24%</text>
                                        <rect x="75" y="100" width="30" height="25"
                                            rx="4" fill="#e0f2fe" />
                                        <text x="90" y="118" textAnchor="middle"
                                            fontSize="12" fill="#ff5b3c"
                                            fontWeight="bold">1.2K</text>
                                        <rect x="115" y="100" width="30" height="25"
                                            rx="4" fill="#fef3c7" />
                                        <text x="130" y="118" textAnchor="middle"
                                            fontSize="12" fill="#f59e0b"
                                            fontWeight="bold">89%</text>
                                    </svg>
                                </div>
                            </div>
                            <h3>Track Every Scan</h3>
                            <p>Get the information you need to understand which
                                codes work and which need optimization with detailed
                                analytics.</p>
                            <ul className="qr-feature-bullets">
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Real-time scan tracking
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Geographic location data
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Device and browser insights
                                </li>
                            </ul>
                        </div>

                        <div className="qr-feature-card">
                            <div className="qr-feature-visual">
                                <div className="feature-illustration">
                                    <svg width="200" height="160"
                                        viewBox="0 0 200 160" fill="none">
                                        <rect x="30" y="30" width="140" height="100"
                                            rx="12" fill="#f0f9ff" stroke="#bae6fd"
                                            strokeWidth="2" />
                                        <rect x="50" y="50" width="40" height="40"
                                            rx="4" fill="#ff5b3c" />
                                        <rect x="55" y="55" width="30" height="30"
                                            rx="2" fill="white" />
                                        <rect x="60" y="60" width="20" height="20"
                                            rx="1" fill="#ff5b3c" />
                                        <rect x="110" y="50" width="40" height="10"
                                            rx="2" fill="#ff5b3c" />
                                        <rect x="110" y="65" width="30" height="6"
                                            rx="1" fill="#d4d4d4" />
                                        <rect x="110" y="75" width="35" height="6"
                                            rx="1" fill="#d4d4d4" />
                                        <path d="M50 110h100" stroke="#e5e5e5"
                                            strokeWidth="2" />
                                        <circle cx="70" cy="110" r="8"
                                            fill="#22c55e" />
                                        <circle cx="100" cy="110" r="8"
                                            fill="#ff5b3c" />
                                        <circle cx="130" cy="110" r="8"
                                            fill="#a855f7" />
                                    </svg>
                                </div>
                            </div>
                            <h3>Unified Platform</h3>
                            <p>Manage QR Codes and links in one dashboard, so you
                                can make changes and create new assets without
                                switching platforms.</p>
                            <ul className="qr-feature-bullets">
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Single dashboard for all assets
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Streamlined campaign analysis
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Powerful integrations
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section >

            {/* <!--Platform Section-- > */}
            < section className="qr-platform" >
                <div className="container">
                    <div className="qr-platform-grid">
                        <div className="qr-platform-content">
                            <h2>The Zurix Platform</h2>
                            <p>Use our URL shortener, QR Codes, and landing pages to
                                engage your audience and connect them to the right
                                information. Build, edit, and track it all in one
                                place.</p>

                            <div className="qr-platform-features">
                                <div className="platform-feature">
                                    <div className="platform-feature-icon">
                                        <svg width="24" height="24"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" strokeWidth="2">
                                            <path
                                                d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                            <path
                                                d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                                        </svg>
                                    </div>
                                    <div className="platform-feature-text">
                                        <h4>URL Shortener</h4>
                                        <p>Create branded short links at scale with
                                            advanced analytics and tracking.</p>
                                    </div>
                                </div>

                                <div className="platform-feature">
                                    <div className="platform-feature-icon">
                                        <svg width="24" height="24"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="3" width="7"
                                                height="7" />
                                            <rect x="14" y="3" width="7"
                                                height="7" />
                                            <rect x="14" y="14" width="7"
                                                height="7" />
                                            <rect x="3" y="14" width="7"
                                                height="7" />
                                        </svg>
                                    </div>
                                    <div className="platform-feature-text">
                                        <h4>QR Code Generator</h4>
                                        <p>Dynamic, customizable QR Codes that fit
                                            every business need.</p>
                                    </div>
                                </div>

                                <div className="platform-feature">
                                    <div className="platform-feature-icon">
                                        <svg width="24" height="24"
                                            viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" strokeWidth="2">
                                            <path d="M3 3v18h18" />
                                            <path d="M7 16l4-4 4 4 6-6" />
                                        </svg>
                                    </div>
                                    <div className="platform-feature-text">
                                        <h4>Analytics</h4>
                                        <p>Track and analyze performance across all
                                            your links and QR Codes.</p>
                                    </div>
                                </div>
                            </div>

                            <Button variant="btn btn-primary btn-lg" label="Get
                                Started Free" onClick={handleFreeTrial} />
                        </div>

                        <div className="qr-platform-visual">
                            <div className="platform-dashboard-img">
                                <div className="dashboard-mockup">
                                    <div className="mockup-stats">
                                        <div className="mockup-stat">
                                            <div
                                                className="mockup-stat-value">12.5K</div>
                                            <div className="mockup-stat-label">Total
                                                Scans</div>
                                        </div>
                                        <div className="mockup-stat">
                                            <div className="mockup-stat-value">48</div>
                                            <div className="mockup-stat-label">QR
                                                Codes</div>
                                        </div>
                                        <div className="mockup-stat">
                                            <div
                                                className="mockup-stat-value">+24%</div>
                                            <div className="mockup-stat-label">This
                                                Week</div>
                                        </div>
                                    </div>
                                    <div className="mockup-chart">
                                        <div className="mockup-bar" style={{ height: "40%" }}></div>
                                        <div className="mockup-bar" style={{ height: "60%" }}></div>
                                        <div className="mockup-bar" style={{ height: "45%" }}></div>
                                        <div className="mockup-bar" style={{ height: "80%" }}></div>
                                        <div className="mockup-bar" style={{ height: "65%" }}></div>
                                        <div className="mockup-bar" style={{ height: "90%" }}></div>
                                        <div className="mockup-bar" style={{ height: "75%" }}></div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* <!--Products Section-- > */}
            < section className="qr-products" >
                <div className="container">
                    <div className="qr-products-header ">
                        <SectionTitle>Everything You Need in One Platform</SectionTitle>
                        <SectionSubtitle>Zurix provides all the tools you need to create,
                            manage, and track your digital connections.</SectionSubtitle>
                    </div>
                    <div className="qr-products-grid">
                        <div className="qr-product-card">
                            <div className="qr-product-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path
                                        d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                    <path
                                        d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                                </svg>
                            </div>
                            <h3>URL Shortener</h3>
                            <p>A comprehensive solution to make every connection
                                between your content and audience more powerful.</p>
                            <ul className="qr-product-features">
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    URL shortening at scale
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Custom branded domains
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    URL redirects
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Advanced analytics & tracking
                                </li>
                            </ul>
                            <a href="index.html" className="qr-product-link">
                                Learn more
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>

                        <div className="qr-product-card">
                            <div className="qr-product-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <rect x="3" y="3" width="7" height="7" />
                                    <rect x="14" y="3" width="7" height="7" />
                                    <rect x="14" y="14" width="7" height="7" />
                                    <rect x="3" y="14" width="7" height="7" />
                                </svg>
                            </div>
                            <h3>QR Codes</h3>
                            <p>Dynamic QR Code solutions designed to fit every
                                business need with full customization options.</p>
                            <ul className="qr-product-features">
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Custom colors & branding
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Logo integration
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Multiple download formats
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Scan analytics & tracking
                                </li>
                            </ul>
                            <a href="qr-codes.html" className="qr-product-link">
                                Learn more
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>

                        <div className="qr-product-card">
                            <div className="qr-product-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path d="M3 3v18h18" />
                                    <path d="M7 16l4-4 4 4 6-6" />
                                </svg>
                            </div>
                            <h3>Analytics</h3>
                            <p>A central place to track and analyze performance
                                across all your links and QR Codes.</p>
                            <ul className="qr-product-features">
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Real-time click tracking
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Geographic insights
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Device & browser data
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><polyline
                                            points="20 6 9 17 4 12" /></svg>
                                    Exportable reports
                                </li>
                            </ul>
                            <a href="index.html" className="qr-product-link">
                                Learn more
                                <svg width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </section >

            {/* <!--Testimonials --> */}
            < section className="qr-testimonials" >
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>What Our Customers Are Saying</SectionTitle>

                    </div>
                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <p className="testimonial-quote">When it came to deciding on
                                a platform for generating all of our QR Codes, there
                                was a general consensus among the team—of course we
                                should use Zurix! The customization options are
                                incredible.</p>
                            <div className="testimonial-author">
                                <div className="author-avatar">MP</div>
                                <div className="author-info">
                                    <h4>Maria Parker</h4>
                                    <p>Marketing Lead at TechFlow</p>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <p className="testimonial-quote">When customers scan our QR
                                codes, they get a seamless experience. The analytics
                                help us understand which campaigns are performing
                                best and where to focus our efforts.</p>
                            <div className="testimonial-author">
                                <div className="author-avatar">JC</div>
                                <div className="author-info">
                                    <h4>James Chen</h4>
                                    <p>Product Manager at StartupCo</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* <!--FAQ Section-- > */}
            <section className="qr-faq">
                <div className="container">
                    <div className="section-header">
                        <SectionTitle>Frequently Asked Questions</SectionTitle>

                    </div>

                    <div className="faq-list">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`faq-item ${openFaq === index ? "active" : ""}`}
                            >
                                <button
                                    className="faq-question"
                                    onClick={() =>
                                        setOpenFaq(openFaq === index ? null : index)
                                    }
                                >
                                    {faq.question}
                                    <svg
                                        className="faq-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>

                                <div className="faq-answer">
                                    <div className="faq-answer-content">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* <!--CTA Section-- > */}

            <CtaSection
                title="More Than Just a QR Code Generator"
                label="Track, analyze, and optimize all your connections in one place. Join thousands of businesses using Zurix."
                buttons={[
                    {
                        label: "Get Started Free",
                        variant: "btn btn-primary btn-lg",
                    },
                ]}
            />
        </>
    );
};

export default QrCodes;
