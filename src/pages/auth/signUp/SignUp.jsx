import React from "react";
import { Link, useNavigate } from "react-router-dom";

import logo from "../../../assets/images/logo.svg"
import "../login/Login.css";
import InputField from "../../../component/form/input/Input";

const SignUp = () => {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        const password = e.target.password.value;
        const confirmPassword = e.target.confirmPassword.value;

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        navigate("/onboarding");

    }
    return (
        <div className="auth-container">
            <div className="auth-left">
                <div className="auth-content">
                    <div className="auth-brand">
                        <Link to="/" className="logo">
                            <img src={logo} alt="Zurix" />
                        </Link>
                    </div>

                    <h1>Create your account</h1>
                    <p className="auth-subtitle">
                        Start shortening links and tracking performance today
                    </p>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <InputField
                            label="Full name"
                            id="name"
                            type="text"
                            placeholder="John Doe"
                            required
                            autoFocus
                        />


                        <InputField
                            label="Email address"
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            required
                            autoFocus
                        />

                        <InputField
                            label="Password"
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            required
                        />


                        <InputField
                            label="Confirm password"
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            required
                        />
                        <div className="form-group">
                            <label className="checkbox-label">
                                <input type="checkbox" required />
                                <span>
                                    I agree to the{" "}
                                    <Link to="/terms" className="link">
                                        Terms of Service
                                    </Link>{" "}
                                    and{" "}
                                    <Link to="/privacy" className="link">
                                        Privacy Policy
                                    </Link>
                                </span>
                            </label>
                        </div>

                        <button type="submit" className="btn btn-primary btn-full">
                            Create Account
                        </button>
                    </form>

                    <div className="auth-divider">
                        <span>Or sign up with</span>
                    </div>

                    <div className="auth-social">
                        <button className="social-btn">Google</button>
                        <button className="social-btn">GitHub</button>
                    </div>

                    <div className="auth-footer">
                        <p>
                            Already have an account?{" "}
                            <Link to="/LogInPage" className="link">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            <div className="auth-right">
                <div className="auth-visual">
                    <div className="visual-content">
                        <h2>Start Your Free Trial</h2>
                        <p>
                            No credit card required. Get started in seconds and shorten
                            your first link today.
                        </p>

                        <div className="visual-features">
                            {[
                                "100 free links per month",
                                "Full analytics dashboard",
                                "Upgrade anytime",
                            ].map((item, index) => (
                                <div className="visual-feature" key={index}>
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
