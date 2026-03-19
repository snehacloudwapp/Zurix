import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../onboarding/Onboarding.css";
import logo from "../../assets/images/logo.svg"
const Onboarding = () => {

    const [role, setRole] = useState("");
    const [useCases, setUseCases] = useState([]);
    const [longUrl, setLongUrl] = useState("");
    const [shortLink, setShortLink] = useState("");


    const [companySize, setCompanySize] = useState("");

    const [step, setStep] = useState(1);
    const navigate = useNavigate();

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleFinalSubmit = (e) => {
        e.preventDefault();
        navigate("/dashboard");
    };

    const goToDashboard = () => {
        navigate("/dashboard");
    };

    return (
        <div className="onboarding-container">
            <header className="onboarding-header">
                <Link to="/" className="logo">
                    <img src={logo} alt="Zurix" height="32" />
                </Link>
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${(step / 3) * 100}%` }}
                    ></div>
                </div>
                <span className="step-indicator">Step {step} of 3</span>
            </header>

            <main className="onboarding-main">
                {[1, 2, 3].map((s) => (
                    <section
                        key={s}
                        className={`onboarding-step ${step === s ? "active" : ""}`}
                    >
                        {s === 1 && (
                            <div className="step-content">
                                <h1>Welcome to Zurix!</h1>
                                <p>Let's personalize your experience.Tell us about yourself.

                                </p>

                                <form
                                    className="onboarding-form"
                                    onSubmit={(e) => {
                                        e.preventDefault();

                                        if (!role || !companySize) {
                                            alert("Please fill all fields");
                                            return;
                                        }

                                        nextStep();
                                    }}
                                >
                                    {/* ROLE */}
                                    <div className="form-group">
                                        <label className="form-label">What's your role?</label>
                                        <select
                                            className="form-input"
                                            value={role}
                                            onChange={(e) => setRole(e.target.value)}
                                            required
                                        >
                                            <option value="">Select your role</option>
                                            <option value="marketer">Marketing Professional</option>
                                            <option value="developer">Developer</option>
                                            <option value="business">Business Owner</option>
                                            <option value="creator">Content Creator</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    {/* COMPANY SIZE */}
                                    <div className="form-group">
                                        <label className="form-label">Company size</label>

                                        <div className="radio-group">
                                            <label className="radio-option">
                                                <input
                                                    type="radio"
                                                    name="company_size"
                                                    value="solo"
                                                    checked={companySize === "solo"}
                                                    onChange={(e) => setCompanySize(e.target.value)}
                                                    required
                                                />
                                                <span>Just me</span>
                                            </label>

                                            <label className="radio-option">
                                                <input
                                                    type="radio"
                                                    name="company_size"
                                                    value="small"
                                                    checked={companySize === "small"}
                                                    onChange={(e) => setCompanySize(e.target.value)}
                                                />
                                                <span>2-10</span>
                                            </label>

                                            <label className="radio-option">
                                                <input
                                                    type="radio"
                                                    name="company_size"
                                                    value="medium"
                                                    checked={companySize === "medium"}
                                                    onChange={(e) => setCompanySize(e.target.value)}
                                                />
                                                <span>11-50</span>
                                            </label>

                                            <label className="radio-option">
                                                <input
                                                    type="radio"
                                                    name="company_size"
                                                    value="large"
                                                    checked={companySize === "large"}
                                                    onChange={(e) => setCompanySize(e.target.value)}
                                                />
                                                <span>50+</span>
                                            </label>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg btn-block"
                                    >
                                        Continue
                                    </button>
                                </form>
                            </div>
                        )}

                        {s === 2 && (
                            <div className="step-content">
                                <div className="step-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                    </svg>
                                </div>

                                <h1>What will you use Zurix for?</h1>
                                <p>Select all that apply to get personalized recommendations.</p>

                                <form
                                    className="onboarding-form"
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        if (useCases.length === 0) {
                                            alert("Please select at least one option");
                                            return;
                                        }
                                        nextStep();
                                    }}
                                >
                                    <div className="checkbox-grid">

                                        {/* URL Shortening */}
                                        <label className="checkbox-card">
                                            <input
                                                type="checkbox"
                                                value="url_shortening"
                                                checked={useCases.includes("url_shortening")}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setUseCases((prev) =>
                                                        prev.includes(value)
                                                            ? prev.filter((item) => item !== value)
                                                            : [...prev, value]
                                                    );
                                                }}
                                            />
                                            <div className="checkbox-card-content">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                                </svg>
                                                <span>URL Shortening</span>
                                            </div>
                                        </label>

                                        {/* QR Codes */}
                                        <label className="checkbox-card">
                                            <input
                                                type="checkbox"
                                                value="qr_codes"
                                                checked={useCases.includes("qr_codes")}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setUseCases((prev) =>
                                                        prev.includes(value)
                                                            ? prev.filter((item) => item !== value)
                                                            : [...prev, value]
                                                    );
                                                }}
                                            />
                                            <div className="checkbox-card-content">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="3" y="3" width="7" height="7"></rect>
                                                    <rect x="14" y="3" width="7" height="7"></rect>
                                                    <rect x="3" y="14" width="7" height="7"></rect>
                                                    <path d="M14 14h7v7h-7z"></path>
                                                </svg>
                                                <span>QR Codes</span>
                                            </div>
                                        </label>

                                        {/* Analytics */}
                                        <label className="checkbox-card">
                                            <input
                                                type="checkbox"
                                                value="analytics"
                                                checked={useCases.includes("analytics")}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setUseCases((prev) =>
                                                        prev.includes(value)
                                                            ? prev.filter((item) => item !== value)
                                                            : [...prev, value]
                                                    );
                                                }}
                                            />
                                            <div className="checkbox-card-content">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M18 20V10"></path>
                                                    <path d="M12 20V4"></path>
                                                    <path d="M6 20v-6"></path>
                                                </svg>
                                                <span>Analytics</span>
                                            </div>
                                        </label>

                                        {/* Custom Domains */}
                                        <label className="checkbox-card">
                                            <input
                                                type="checkbox"
                                                value="custom_domains"
                                                checked={useCases.includes("custom_domains")}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setUseCases((prev) =>
                                                        prev.includes(value)
                                                            ? prev.filter((item) => item !== value)
                                                            : [...prev, value]
                                                    );
                                                }}
                                            />
                                            <div className="checkbox-card-content">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="10"></circle>
                                                    <line x1="2" y1="12" x2="22" y2="12"></line>
                                                </svg>
                                                <span>Custom Domains</span>
                                            </div>
                                        </label>

                                        {/* Landing Pages */}
                                        <label className="checkbox-card">
                                            <input
                                                type="checkbox"
                                                value="landing_pages"
                                                checked={useCases.includes("landing_pages")}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setUseCases((prev) =>
                                                        prev.includes(value)
                                                            ? prev.filter((item) => item !== value)
                                                            : [...prev, value]
                                                    );
                                                }}
                                            />
                                            <div className="checkbox-card-content">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                                                    <path d="M3 9h18"></path>
                                                    <path d="M9 21V9"></path>
                                                </svg>
                                                <span>Landing Pages</span>
                                            </div>
                                        </label>

                                        {/* Team Collaboration */}
                                        <label className="checkbox-card">
                                            <input
                                                type="checkbox"
                                                value="team"
                                                checked={useCases.includes("team")}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setUseCases((prev) =>
                                                        prev.includes(value)
                                                            ? prev.filter((item) => item !== value)
                                                            : [...prev, value]
                                                    );
                                                }}
                                            />
                                            <div className="checkbox-card-content">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                                    <circle cx="9" cy="7" r="4"></circle>
                                                </svg>
                                                <span>Team Collaboration</span>
                                            </div>
                                        </label>

                                    </div>

                                    <div className="form-actions">
                                        <button
                                            type="button"
                                            className="btn btn-secondary btn-lg"
                                            onClick={prevStep}
                                        >
                                            Back
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-lg"
                                        >
                                            Continue
                                        </button>
                                    </div>
                                </form>
                            </div>

                        )}

                        {s === 3 && (
                            <div className="step-content">

                                {/* Top Icon */}
                                <div className="step-icon">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                                    </svg>
                                </div>

                                <h1>Create your first link</h1>
                                <p>Try it out! Shorten a URL to see how Zurix works.</p>

                                <form
                                    className="onboarding-form"
                                    onSubmit={(e) => {
                                        e.preventDefault();

                                        if (!longUrl) {
                                            alert("Please enter a URL");
                                            return;
                                        }

                                        // Fake short link generate
                                        const randomCode = Math.random().toString(36).substring(2, 8);
                                        const generatedLink = `zurix.io/${randomCode}`;

                                        setShortLink(generatedLink);
                                    }}
                                >
                                    <div className="form-group">
                                        <label className="form-label">Paste a long URL</label>
                                        <input
                                            type="url"
                                            className="form-input"
                                            placeholder="https://example.com/your-long-url"
                                            value={longUrl}
                                            onChange={(e) => setLongUrl(e.target.value)}
                                        />
                                    </div>

                                    {/* Shortened Result */}
                                    {shortLink && (
                                        <div className="shortened-result">
                                            <div className="result-label">Your short link</div>
                                            <div className="result-link">
                                                <span>{shortLink}</span>

                                                <button
                                                    type="button"
                                                    className="copy-btn"
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(shortLink);
                                                        alert("Copied!");
                                                    }}
                                                >
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                                                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    <div className="form-actions">
                                        <button
                                            type="button"
                                            className="btn btn-secondary btn-lg"
                                            onClick={prevStep}
                                        >
                                            Back
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-primary btn-lg"
                                            onClick={() => navigate("/dashboard")}
                                        >
                                            Go to Dashboard
                                        </button>
                                    </div>
                                </form>

                                <button
                                    className="skip-link"
                                    onClick={() => navigate("/dashboard")}
                                >
                                    Skip for now
                                </button>
                            </div>

                        )}
                    </section>
                ))}
            </main>

        </div>
    );
};

export default Onboarding;
