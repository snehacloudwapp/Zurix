import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../contactPage/Contact.css"
import CtaSection from "../../component/sections/ctaSection/CtaSection";
import InputField from "../../component/form/input/Input";
import useFreeTrial from "../../hooks/useFreeTrial";
const ContactPage = () => {
    const navigate = useNavigate();
    const handleFreeTrial = useFreeTrial()
    const officesData = [
        {
            id: "sf",
            title: "San Francisco (HQ)",
            address: (
                <>
                    100 Market Street, Suite 300 <br />
                    San Francisco, CA 94105
                </>
            ),
            icon: (
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            ),
        },
        {
            id: "london",
            title: "London",
            address: (
                <>
                    25 Old Broad Street <br />
                    London EC2N 1HN, UK
                </>
            ),
            icon: (
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            ),
        },
        {
            id: "singapore",
            title: "Singapore",
            address: (
                <>
                    1 Raffles Place, #20-61 <br />
                    Singapore 048616
                </>
            ),
            icon: (
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            ),
        },
    ];
    const faqs = [
        {
            question: "How quickly can I expect a response?",
            answer:
                "Our team typically responds within 2 hours during business hours. For urgent matters, use our live chat for instant support."
        },
        {
            question: "Do you offer enterprise pricing?",
            answer:
                "Yes! We offer custom enterprise plans with dedicated support, SLAs, and advanced features. Contact our sales team for a quote."
        },
        {
            question: "Can I schedule a product demo?",
            answer:
                'Absolutely! Fill out the contact form and select "Request a Demo" to schedule a personalized walkthrough of our platform.'
        },
        {
            question: "What's included in the free trial?",
            answer:
                "Our 14-day free trial includes full access to all Business plan features with no credit card required."
        },
        {
            question: "Do you have an affiliate program?",
            answer:
                "Yes, we offer a generous affiliate program with up to 30% recurring commissions. Contact us for more details."
        },
        {
            question: "Where can I find technical documentation?",
            answer:
                "Visit our Developer Hub for comprehensive API documentation, SDKs, and integration guides."
        }
    ];


    return (
        <>
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="container">
                    <span className="contact-hero-badge">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        Contact Us
                    </span>

                    <h1 className="contact-hero-title">
                        Let's Start a <span>Conversation</span>
                    </h1>

                    <p className="contact-hero-desc">
                        Have questions about Zurix? We're here to help.
                    </p>
                </div>
            </section>

            {/* <!-- Contact Methods --> */}
            <section className="contact-methods">
                <div className="container">
                    <div className="methods-grid">
                        <a href="mailto:sales@zurix.io" className="method-card">
                            <div className="method-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path
                                        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline
                                        points="22,6 12,13 2,6" /></svg>
                            </div>
                            <h3>Email Us</h3>
                            <p>For general inquiries and support</p>
                            <span className="method-link">sales@zurix.io</span>
                        </a>
                        <a href="tel:+1-800-ZURIX" className="method-card">
                            <div className="method-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path
                                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                            </div>
                            <h3>Call Us</h3>
                            <p>Mon-Fri from 8am to 6pm</p>
                            <span className="method-link">+1 (800) ZURIX</span>
                        </a>
                        <a href="#" className="method-card">
                            <div className="method-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><path
                                        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                            </div>
                            <h3>Live Chat</h3>
                            <p>Instant support from our team</p>
                            <span className="method-link">Start Chat</span>
                        </a>
                        <a href="#" className="method-card">
                            <div className="method-icon">
                                <svg width="28" height="28" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    strokeWidth="2"><circle cx="12" cy="12"
                                        r="10" /><path
                                        d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line
                                        x1="12" y1="17" x2="12.01" y2="17" /></svg>
                            </div>
                            <h3>Help Center</h3>
                            <p>Browse FAQs and guides</p>
                            <span className="method-link">Visit Help Center</span>
                        </a>
                    </div>
                </div>
            </section>


            {/* Main Contact Section */}
            <section className="contact-main">
                <div className="container">
                    <div className="contact-grid">
                        {/* <!-- Contact Info --> */}
                        <div className="contact-info">
                            <h2>Get in <span>Touch</span></h2>
                            <p>Whether you're looking for a demo, have a question
                                about our products, or want to explore partnership
                                opportunities, we'd love to hear from you.</p>

                            {/* <!-- Office Locations --> */}
                            <div className="office-cards">
                                {
                                    officesData && officesData.map((item) => (
                                        <div className="office-card">
                                            <div className="office-marker">
                                                {item.icon}
                                            </div>
                                            <div className="office-details">
                                                <h4>{item.title}</h4>
                                                <p>{item.address}</p>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>

                            {/* <!-- Response Time --> */}
                            <div className="response-badge">
                                <span className="response-dot"></span>
                                <span className="response-text">Average response time:
                                    <strong>Under 2 hours</strong></span>
                            </div>
                        </div>

                        {/* <!-- Contact Form --> */}
                        <div className="contact-form-wrapper">
                            <h3>Send us a message</h3>
                            <p>Fill out the form below and we'll get back to you
                                shortly.</p>

                            <form className="contact-form">
                                <div className="form-row">
                                    <InputField
                                        label="First Name *"
                                        id="firstName"
                                        type="text"
                                        placeholder="John"
                                        required
                                    />

                                    <InputField
                                        label="Last Name *"
                                        id="lastName"
                                        type="text"
                                        placeholder="Doe"
                                        required
                                    />

                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Work Email
                                            *</label>
                                        <input type="email" className="form-input"
                                            placeholder="john@company.com" required />
                                    </div>
                                    <InputField
                                        label="Phone Number"
                                        id="phone"
                                        type="tel"
                                        placeholder="+1 (555) 000-0000"
                                    />

                                </div>
                                <InputField
                                    label="Company Name"
                                    id="companyName"
                                    placeholder="Your Company"
                                />
                                <div className="form-group">
                                    <label className="form-label">What can we help you
                                        with? *</label>
                                    <select className="form-select" required>
                                        <option value>Select a topic</option>
                                        <option value="sales">Sales Inquiry</option>
                                        <option value="support">Technical
                                            Support</option>
                                        <option value="demo">Request a Demo</option>
                                        <option
                                            value="partnership">Partnership</option>
                                        <option value="press">Press & Media</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Message *</label>
                                    <textarea className="form-input"
                                        placeholder="Tell us about your project or ask us any questions..."
                                        required></textarea>
                                </div>
                                <button type="submit" className="submit-btn">
                                    Send Message
                                    <svg width="20" height="20" viewBox="0 0 24 24"
                                        fill="none" stroke="currentColor"
                                        strokeWidth="2"><line x1="22" y1="2"
                                            x2="11" y2="13" /><polygon
                                            points="22 2 15 22 11 13 2 9 22 2" /></svg>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- FAQ Section --> */}
            <section className="contact-faq">
                <div className="container">
                    <div className="faq-header">
                        <h2>Frequently Asked Questions</h2>
                        <p>Quick answers to common questions</p>
                    </div>
                    <div className="faq-grid">
                        {faqs && faqs.map((faq) => (
                            <div className="faq-item">
                                <h4>{faq.question}</h4>
                                <p>{faq.answer}</p>
                            </div>
                        ))}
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
                        label: "Start Free Trial",
                        variant: "btn btn-primary btn-lg",
                        onClick: handleFreeTrial
                    },
                    {
                        label: "View Pricing",
                        variant: "btn btn-secondary btn-lg",
                        onClick: () => navigate("/", { state: { scrollTo: "pricing" } })
                    },
                ]}
            />
        </>
    );
};

export default ContactPage;
