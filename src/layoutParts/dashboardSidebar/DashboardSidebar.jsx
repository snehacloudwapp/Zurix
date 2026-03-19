import "../dashboardSidebar/DashboardSidebar.css";
import { NavLink, Link } from "react-router-dom";
import logo from "../../assets/images/logo.svg";
import { useState } from "react";

const DashbordSidebar = ({ isOpen, setIsOpen }) => {

    const sidebarMenu = [
        {
            section: "Products",
            items: [
                {
                    label: "Dashboard",
                    to: "/dashboard",
                    end: true,
                    icon: (
                        <>
                            <rect x="3" y="3" width="7" height="7" />
                            <rect x="14" y="3" width="7" height="7" />
                            <rect x="14" y="14" width="7" height="7" />
                            <rect x="3" y="14" width="7" height="7" />
                        </>
                    ),
                },
                {
                    label: "URL Shortener",
                    to: "/dashboard/dashboardurlshortner",
                    icon: (
                        <>
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                        </>
                    ),
                },
                {
                    label: "QR Code Generator",
                    to: "/dashboard/dashboardqr",
                    icon: (
                        <>
                            <rect x="3" y="3" width="7" height="7" />
                            <rect x="14" y="3" width="7" height="7" />
                            <rect x="3" y="14" width="7" height="7" />
                            <path d="M14 14h7v7h-7z" />
                        </>
                    ),
                },
                {
                    label: "Custom Domains",
                    to: "/dashboard/dashboardcustomdomains",
                    icon: (
                        <>
                            <circle cx="12" cy="12" r="10" />
                            <line x1="2" y1="12" x2="22" y2="12" />
                            <path d="M12 2a15.3 15.3 0 0 1 0 20a15.3 15.3 0 0 1 0-20z" />
                        </>
                    ),
                },
                {
                    label: "Landing Pages",
                    to: "/dashboard/dashboardlandingpage",
                    icon: (
                        <>
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <path d="M3 9h18" />
                            <path d="M9 21V9" />
                        </>
                    ),
                },
                {
                    label: "Analytics",
                    to: "/dashboard/dashboardanalytics",
                    icon: (
                        <>
                            <path d="M18 20V10" />
                            <path d="M12 20V4" />
                            <path d="M6 20v-6" />
                        </>
                    ),
                },
            ],
        },
        {
            section: "Solutions",
            items: [
                {
                    label: "E-Commerce",
                    to: "/ecommerce",
                    icon: (
                        <>
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </>
                    ),
                },
                {
                    label: "Agents Aggregation",
                    to: "/agentsAggregation",
                    icon: (
                        <>
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 1 1 0 7.75" />
                        </>
                    ),
                },
                {
                    label: "Financial Services",
                    to: "/financial",
                    icon: (
                        <>
                            <line x1="12" y1="1" x2="12" y2="23" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </>
                    ),
                },
            ],
        },
        {
            section: "Account",
            items: [
                {
                    label: "Settings",
                    to: "/dashboard/settings",
                    icon: (
                        <>
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83a2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33a1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2a2 2 0 0 1-2-2v-.09a1.65 1.65 0 0 0-1-1.51a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0a2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2a2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83a2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2a2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0a2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                        </>
                    ),
                },
            ],
        },
    ];

    const navClass = ({ isActive }) =>
        isActive ? "nav-item active" : "nav-item";

    return (
        <>
            {/* Mobile menu */}
            <div
                className={`mobile_menu ${!isOpen ? "active" : ""}`}
                onClick={() => setIsOpen(true)}>
                <svg fill="#000000" width="800px" height="800px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M21,17 C21.5522847,17 22,17.4477153 22,18 C22,18.5522847 21.5522847,19 21,19 L3,19 C2.44771525,19 2,18.5522847 2,18 C2,17.4477153 2.44771525,17 3,17 L21,17 Z M21,11 C21.5522847,11 22,11.4477153 22,12 C22,12.5522847 21.5522847,13 21,13 L3,13 C2.44771525,13 2,12.5522847 2,12 C2,11.4477153 2.44771525,11 3,11 L21,11 Z M21,5 C21.5522847,5 22,5.44771525 22,6 C22,6.55228475 21.5522847,7 21,7 L3,7 C2.44771525,7 2,6.55228475 2,6 C2,5.44771525 2.44771525,5 3,5 L21,5 Z" />
                </svg>
            </div>
            <aside className={`sidebar ${isOpen ? "open" : ""}`}>
                {/* Header */}
                <div className="sidebar-header">
                    <Link to="/" className="logo">
                        <img src={logo} alt="Zurix" height="32" />
                    </Link>

                    {/* close icon */}
                    <svg viewBox="-6 -6 24 24" className="jam jam-close" onClick={() => setIsOpen(false)}>
                        <path d="M7.314 5.9l3.535-3.536A1 1 0 1 0 9.435.95L5.899 4.485 2.364.95A1 1 0 1 0 .95 2.364l3.535 3.535L.95 9.435a1 1 0 1 0 1.414 1.414l3.535-3.535 3.536 3.535a1 1 0 1 0 1.414-1.414L7.314 5.899z" />
                    </svg>
                </div>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    {sidebarMenu.map((group) => (
                        <div key={group.section}>
                            <div className="nav-section-label">{group.section}</div>

                            {group.items.map((item) => (
                                <NavLink
                                    key={item.label}
                                    to={item.to}
                                    end={item.end}
                                    className={navClass}
                                    onClick={() => setIsOpen(false)}
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        {item.icon}
                                    </svg>
                                    <span>{item.label}</span>
                                </NavLink>
                            ))}
                        </div>
                    ))}

                    <button className="btn btn-primary logout-btn">Logout</button>
                </nav>

                {/* Footer */}
                <div className="sidebar-footer">
                    <div className="user-menu">
                        <div className="user-avatar">JD</div>
                        <div className="user-info">
                            <div className="user-name">John Doe</div>
                            <div className="user-email">john@company.com</div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default DashbordSidebar;
