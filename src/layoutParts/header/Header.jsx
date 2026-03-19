import logo from "../../assets/images/logo.svg";
import "../header/Header.css"
import { Link, useLocation } from "react-router-dom"
import { useState, useEffect, useRef } from "react";

const Header = () => {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const location = useLocation();
    const navRef = useRef(null);
    const [activeItem, setActiveItem] = useState(null);
    const handleToggle = (name) => {
        setActiveItem(prev => (prev === name ? null : name));
    };
    useEffect(() => {
        setActiveItem(null);
        setIsMobileOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const closeDropdown = (event) => {
            // click outside
            if (event?.type === "mousedown") {
                if (navRef.current && !navRef.current.contains(event.target)) {
                    setActiveItem(null);
                }
            }

            // scroll
            if (event?.type === "scroll") {
                setActiveItem(null);
                setIsMobileOpen(false);
            }
        };

        document.addEventListener("mousedown", closeDropdown);
        window.addEventListener("scroll", closeDropdown, true);

        return () => {
            document.removeEventListener("mousedown", closeDropdown);
            window.removeEventListener("scroll", closeDropdown, true);
        };
    }, []);




    return (
        <>
            {/* <!-- Navigation --> */}
            <nav className="navbar">
                <div className="container">
                    <div className="nav-content">
                        <Link
                            to="/"
                            className="logo"
                            onClick={() => {
                                window.scrollTo(0, 0);
                                setIsMobileOpen(false);   // add this
                            }}
                        >
                            <img src={logo} alt="Zurix" />
                        </Link>

                        <div
                            className={`nav-main ${isMobileOpen ? "show" : ""}`}
                            ref={navRef}
                        >
                            {/* <!-- Products Dropdown --> */}
                            <div className={`nav-item ${activeItem === "products" ? "active" : ""}`}>
                                <div className="nav-link" onClick={() => handleToggle("products")}>
                                    Products
                                    <svg viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                            clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div className="nav-dropdown">
                                    <Link to="/" state={{ scrollTo: "shortener" }} className="dropdown-item">
                                        <div className="dropdown-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2">
                                                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                                            </svg>
                                        </div>
                                        <div className="dropdown-content">
                                            <div className="dropdown-title">URL Shortener</div>
                                            <div className="dropdown-desc">Create short,branded links that drive results</div>
                                        </div>
                                    </Link>
                                    <Link to="/QrCodes" className="dropdown-item">
                                        <div className="dropdown-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2">
                                                <rect x="3" y="3" width="7" height="7" />
                                                <rect x="14" y="3" width="7" height="7" />
                                                <rect x="3" y="14" width="7" height="7" />
                                                <path d="M14 14h7v7h-7z" />
                                            </svg>
                                        </div>
                                        <div className="dropdown-content">
                                            <div className="dropdown-title">QR Code
                                                Generator</div>
                                            <div className="dropdown-desc">Generate
                                                dynamic, trackable QR codes</div>
                                        </div>
                                    </Link>
                                    <Link to="CustomDomains" className="dropdown-item">
                                        <div className="dropdown-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2">
                                                <circle cx="12" cy="12" r="10" />
                                                <line x1="2" y1="12" x2="22" y2="12" />
                                                <path
                                                    d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                            </svg>
                                        </div>
                                        <div className="dropdown-content">
                                            <div className="dropdown-title">Custom
                                                Domains</div>
                                            <div className="dropdown-desc">Use your own
                                                branded domain for links</div>
                                        </div>
                                    </Link>
                                    <Link to="LandingPage" className="dropdown-item">
                                        <div className="dropdown-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2">
                                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                                <path d="M3 9h18" />
                                                <path d="M9 21V9" />
                                            </svg>
                                        </div>
                                        <div className="dropdown-content">
                                            <div className="dropdown-title">Landing
                                                Pages</div>
                                            <div className="dropdown-desc">Build
                                                beautiful link-in-bio pages</div>
                                        </div>
                                    </Link>
                                    <Link to="AnalyticsProduct" className="dropdown-item">
                                        <div className="dropdown-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2">
                                                <path d="M18 20V10" />
                                                <path d="M12 20V4" />
                                                <path d="M6 20v-6" />
                                            </svg>
                                        </div>
                                        <div className="dropdown-content">
                                            <div className="dropdown-title">Analytics</div>
                                            <div className="dropdown-desc">Track clicks
                                                and measure performance</div>
                                        </div>
                                    </Link>
                                </div>
                            </div>

                            {/* <!-- Solutions Dropdown --> */}
                            <div className={`nav-item ${activeItem === "solutions" ? "active" : ""}`}>
                                <div className="nav-link" onClick={() => handleToggle("solutions")}>
                                    Solutions
                                    <svg viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd"
                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                            clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div className="nav-dropdown">
                                    <Link to="Ecommerce" className="dropdown-item">
                                        <div className="dropdown-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2">
                                                <circle cx="9" cy="21" r="1" />
                                                <circle cx="20" cy="21" r="1" />
                                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                            </svg>
                                        </div>
                                        <div className="dropdown-content">
                                            <div className="dropdown-title">E-Commerce</div>
                                            <div className="dropdown-desc">Drive sales
                                                with trackable product links</div>
                                        </div>
                                    </Link>
                                    <Link to="AgentsAggregation" className="dropdown-item">
                                        <div className="dropdown-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2">
                                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                                <circle cx="9" cy="7" r="4" />
                                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                            </svg>
                                        </div>
                                        <div className="dropdown-content">
                                            <div className="dropdown-title">Agents
                                                Aggregation</div>
                                            <div className="dropdown-desc">Manage links
                                                across multiple agents</div>
                                        </div>
                                    </Link>
                                    <Link to="Financial" className="dropdown-item">
                                        <div className="dropdown-icon">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2">
                                                <line x1="12" y1="1" x2="12" y2="23" />
                                                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                            </svg>
                                        </div>
                                        <div className="dropdown-content">
                                            <div className="dropdown-title">Financial</div>
                                            <div className="dropdown-desc">Secure links
                                                for financial services</div>
                                        </div>
                                    </Link>
                                </div>
                            </div>

                            <Link to="/" state={{ scrollTo: "pricing" }} className="nav-link">Pricing</Link>
                            <Link to="/" state={{ scrollTo: "features" }} className="nav-link">Use Cases</Link>

                            <div className="nav-actions mobile_nav_action">
                                <button className="lang-select" onClick={() => setIsMobileOpen(false)}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                        strokeWidth="2">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="2" y1="12" x2="22" y2="12"></line>
                                        <path
                                            d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z">
                                        </path>
                                    </svg>
                                    EN
                                </button>
                                <Link to="LogInPage" className="nav-link" onClick={() => setIsMobileOpen(false)}>Log in</Link>
                                <Link to="SignUp" className="btn btn-secondary btn-sm" onClick={() => setIsMobileOpen(false)}>Sign up
                                    Free</Link>
                                <Link to="contactPage" className="btn-contact" onClick={() => setIsMobileOpen(false)}>Get In
                                    Touch</Link>
                            </div>
                        </div>

                        <div className="nav-actions">
                            <button className="lang-select">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    strokeWidth="2">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="2" y1="12" x2="22" y2="12"></line>
                                    <path
                                        d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z">
                                    </path>
                                </svg>
                                EN
                            </button>
                            <Link to="LogInPage" className="nav-link">Log in</Link>
                            <Link to="SignUp" className="btn btn-secondary btn-sm">Sign up Free</Link>
                            <Link to="/ContactPage" className="btn-contact">Get In
                                Touch</Link>
                        </div>
                        {/* <!-- Mobile toggle button --> */}
                        <button className="menu_btn" onClick={() => setIsMobileOpen(prev => !prev)}>
                            <i className="fa fa-bars"></i>
                        </button>
                    </div>
                </div>
            </nav >
        </>
    )
}

export default Header;