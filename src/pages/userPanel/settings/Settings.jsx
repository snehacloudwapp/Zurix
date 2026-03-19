import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom';
import "../settings/Settings.css"
const Settings = () => {

    const { setHeaderData } = useOutletContext();

    useEffect(() => {
        setHeaderData({
            titel: " Setting",
        });
    }, []);
    const [notifications, setNotifications] = useState({
        performance: true,
        milestones: true,
        updates: false,
        marketing: false,
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Password Updated");
    };
    const handleToggle = (key) => {
        setNotifications((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const billingHistory = [
        { date: "Nov 1, 2026", amount: "$29.00" },
        { date: "Oct 1, 2026", amount: "$29.00" },
        { date: "Sep 1, 2026", amount: "$29.00" },
    ];

    const [keys, setKeys] = useState([
        {
            id: 1,
            name: "Production Key",
            value: "zrx_live_1234567890abcdef",
            created: "Oct 15, 2026",
            revealed: false,
        },
        {
            id: 2,
            name: "Test Key",
            value: "zrx_test_abcdef1234567890",
            created: "Sep 20, 2026",
            revealed: false,
        },
    ]);

    const toggleReveal = (id) => {
        setKeys((prev) =>
            prev.map((key) =>
                key.id === id ? { ...key, revealed: !key.revealed } : key
            )
        );
    };

    const revokeKey = (id) => {
        setKeys((prev) => prev.filter((key) => key.id !== id));
    };

    const createNewKey = () => {
        const newKey = {
            id: Date.now(),
            name: "New Key",
            value: "zrx_new_" + Math.random().toString(36).substring(2, 12),
            created: new Date().toDateString(),
            revealed: false,
        };
        setKeys((prev) => [...prev, newKey]);
    };

    const deleteAccount = () => {
        alert("Account Deleted (Demo Only)");
    };
    const navItems = [
        {
            id: "profile",
            label: "Profile",
            icon: (
                <>
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </>
            ),
        },
        {
            id: "security",
            label: "Security",
            icon: (
                <>
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </>
            ),
        },
        {
            id: "notifications",
            label: "Notifications",
            icon: (
                <>
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </>
            ),
        },
        {
            id: "billing",
            label: "Billing",
            icon: (
                <>
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                </>
            ),
        },
        {
            id: "apiKey",
            label: "API Keys",
            icon: (
                <>
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                </>
            ),
        },
    ];

    return (
        <>

            <div className="settings-container">
                {/* Settings Navigation */}
                <nav className="settings-nav">
                    {navItems.map((item, index) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={`settings-nav-item ${index === 0 ? "active" : ""}`}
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
                            {item.label}
                        </a>
                    ))}
                </nav>



                <div className="settings-content">

                    {/* Profile Section */}
                    <section id="profile" className="settings-section">
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h2>Profile Information</h2>
                                <p>Update your personal information and profile picture.</p>
                            </div>

                            <div className="settings-card-body">
                                <div className="profile-avatar-section">
                                    <div className="profile-avatar-large">JD</div>
                                    <div className="profile-avatar-actions">
                                        <button className="btn btn-secondary btn-sm">Change Photo</button>
                                        <button className="btn btn-ghost btn-sm">Remove</button>
                                    </div>
                                </div>

                                <form className="settings-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">First Name</label>
                                            <input type="text" className="form-input" defaultValue="John" />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Last Name</label>
                                            <input type="text" className="form-input" defaultValue="Doe" />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" className="form-input" defaultValue="john@company.com" />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Company</label>
                                        <input type="text" className="form-input" defaultValue="Acme Inc." />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Job Title</label>
                                        <input type="text" className="form-input" defaultValue="Marketing Manager" />
                                    </div>

                                    <div className="form-actions">
                                        <button type="submit" className="btn btn-primary">
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </section>



                    <section className="settings-section" id="security">
                        {/* Password Section */}
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h2>Password</h2>
                                <p>Change your password to keep your account secure.</p>
                            </div>

                            <div className="settings-card-body">
                                <form className="settings-form" onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label className="form-label">Current Password</label>
                                        <input
                                            type="password"
                                            className="form-input"
                                            placeholder="Enter current password"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">New Password</label>
                                        <input
                                            type="password"
                                            className="form-input"
                                            placeholder="Enter new password"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Confirm New Password</label>
                                        <input
                                            type="password"
                                            className="form-input"
                                            placeholder="Confirm new password"
                                        />
                                    </div>

                                    <div className="form-actions">
                                        <button type="submit" className="btn btn-primary">
                                            Update Password
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Two Factor Section */}
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h2>Two-Factor Authentication</h2>
                                <p>Add an extra layer of security to your account.</p>
                            </div>

                            <div className="settings-card-body">
                                <div className="security-option">
                                    <div className="security-option-info">
                                        <h4>Authenticator App</h4>
                                        <p>Use an authenticator app to generate one-time codes.</p>
                                    </div>
                                    <button className="btn btn-secondary btn-sm">
                                        Enable
                                    </button>
                                </div>

                                <div className="security-option">
                                    <div className="security-option-info">
                                        <h4>SMS Authentication</h4>
                                        <p>Receive verification codes via text message.</p>
                                    </div>
                                    <button className="btn btn-secondary btn-sm">
                                        Enable
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Notifications Example */}
                    <section className="settings-section" id="notifications">
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h2>Email Notifications</h2>
                                <p>Manage your email notification preferences.</p>
                            </div>

                            <div className="settings-card-body">
                                {/* Link Performance */}
                                <div className="notification-option">
                                    <div className="notification-option-info">
                                        <h4>Link Performance Reports</h4>
                                        <p>Weekly summary of your link performance.</p>
                                    </div>
                                    <label className="toggle">
                                        <input
                                            type="checkbox"
                                            checked={notifications.performance}
                                            onChange={() => handleToggle("performance")}
                                        />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </div>

                                {/* Click Milestones */}
                                <div className="notification-option">
                                    <div className="notification-option-info">
                                        <h4>Click Milestones</h4>
                                        <p>Get notified when links reach click milestones.</p>
                                    </div>
                                    <label className="toggle">
                                        <input
                                            type="checkbox"
                                            checked={notifications.milestones}
                                            onChange={() => handleToggle("milestones")}
                                        />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </div>

                                {/* Product Updates */}
                                <div className="notification-option">
                                    <div className="notification-option-info">
                                        <h4>Product Updates</h4>
                                        <p>Learn about new features and improvements.</p>
                                    </div>
                                    <label className="toggle">
                                        <input
                                            type="checkbox"
                                            checked={notifications.updates}
                                            onChange={() => handleToggle("updates")}
                                        />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </div>

                                {/* Marketing Emails */}
                                <div className="notification-option">
                                    <div className="notification-option-info">
                                        <h4>Marketing Emails</h4>
                                        <p>Tips, tutorials, and promotional content.</p>
                                    </div>
                                    <label className="toggle">
                                        <input
                                            type="checkbox"
                                            checked={notifications.marketing}
                                            onChange={() => handleToggle("marketing")}
                                        />
                                        <span className="toggle-slider"></span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* billing section */}
                    <section className="settings-section" id="billing">

                        {/* Current Plan */}
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h2>Current Plan</h2>
                                <p>Manage your subscription and billing information.</p>
                            </div>

                            <div className="settings-card-body">
                                <div className="current-plan">
                                    <div className="plan-info">
                                        <div className="plan-badge">Business</div>
                                        <div className="plan-price">
                                            $29<span>/month</span>
                                        </div>
                                        <p className="plan-description">
                                            Unlimited links, advanced analytics, and priority support.
                                        </p>
                                    </div>

                                    <div className="plan-actions">
                                        <button className="btn btn-primary btn-sm">
                                            Upgrade Plan
                                        </button>
                                        <button className="btn btn-ghost btn-sm">
                                            Cancel Subscription
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h2>Payment Method</h2>
                                <p>Update your payment information.</p>
                            </div>

                            <div className="settings-card-body">
                                <div className="payment-method">
                                    <div className="payment-card">
                                        <svg
                                            width="40"
                                            height="40"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                                            <line x1="1" y1="10" x2="23" y2="10" />
                                        </svg>

                                        <div className="payment-card-info">
                                            <div className="payment-card-number">
                                                •••• •••• •••• 4242
                                            </div>
                                            <div className="payment-card-expiry">
                                                Expires 12/2026
                                            </div>
                                        </div>
                                    </div>

                                    <button className="btn btn-secondary btn-sm">
                                        Update
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Billing History */}
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h2>Billing History</h2>
                                <p>Download your past invoices.</p>
                            </div>

                            <div className="settings-card-body">
                                <div className="billing-history">
                                    {billingHistory.map((item, index) => (
                                        <div key={index} className="billing-item">
                                            <div className="billing-item-info">
                                                <span className="billing-date">{item.date}</span>
                                                <span className="billing-amount">{item.amount}</span>
                                            </div>
                                            <button className="btn btn-ghost btn-sm">
                                                Download
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </section>


                    {/* API Keys Section */}
                    <section className="settings-section" id="apiKey">
                        <div className="settings-card">
                            <div className="settings-card-header">
                                <h2>API Keys</h2>
                                <p>Manage your API keys for programmatic access.</p>
                            </div>

                            <div className="settings-card-body">
                                {keys.map((key) => (
                                    <div key={key.id} className="api-key-item">
                                        <div className="api-key-info">
                                            <div className="api-key-name">{key.name}</div>
                                            <div className="api-key-value">
                                                {key.revealed
                                                    ? key.value
                                                    : key.value.slice(0, 10) + "••••••••"}
                                            </div>
                                            <div className="api-key-created">
                                                Created on {key.created}
                                            </div>
                                        </div>

                                        <div className="api-key-actions">
                                            <button
                                                className="btn btn-ghost btn-sm"
                                                onClick={() => toggleReveal(key.id)}
                                            >
                                                {key.revealed ? "Hide" : "Reveal"}
                                            </button>

                                            <button
                                                className="btn btn-ghost btn-sm danger"
                                                onClick={() => revokeKey(key.id)}
                                            >
                                                Revoke
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                <button
                                    className="btn btn-primary"
                                    onClick={createNewKey}
                                >
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                    Create New Key
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Danger Zone */}
                    <section className="settings-section">
                        <div className="settings-card danger">
                            <div className="settings-card-header">
                                <h2>Danger Zone</h2>
                                <p>Irreversible and destructive actions.</p>
                            </div>

                            <div className="settings-card-body">
                                <div className="danger-action">
                                    <div className="danger-action-info">
                                        <h4>Delete Account</h4>
                                        <p>
                                            Permanently delete your account and all associated data.
                                            This action cannot be undone.
                                        </p>
                                    </div>

                                    <button
                                        className="btn btn-ghost btn-sm danger"
                                        onClick={deleteAccount}
                                    >
                                        Delete Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

        </>
    )
}

export default Settings;