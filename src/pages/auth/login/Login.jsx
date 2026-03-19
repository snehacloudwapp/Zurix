import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import logo from "../../../assets/images/logo.svg"
import "./Login.css";
import InputField from "../../../component/form/input/Input";
import Button from "../../../component/ui/button/Button";


const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();
    const handleSumbit = (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log(formData)
        try {
            localStorage.setItem("user", JSON.stringify(formData));

            const user = localStorage.getItem("user");
            if (user) {
                navigate("/dashboard");
            } else {
                navigate("/SignUp");
            }

        } catch (error) {
            console.log(error)
        }
    }

    const handleChange = (e, key) => {
        let data = { ...formData };
        data[key] = e.target.value;
        setFormData({ ...formData, ...data });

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

                    <h1>Welcome back</h1>
                    <p className="auth-subtitle">
                        Sign in to your account to continue
                    </p>
                    <form className="auth-form" onSubmit={handleSumbit} >
                        <InputField label="Email address" id="email" type="email" required autoFocus placeholder="you@example.com" value={formData ? formData.email : ""} onChange={(e) => handleChange(e, "email")} />
                        <InputField label="Password" id="password" type="password" placeholder="Enter your password" required value={formData ? formData.password : ""} onChange={(e) => handleChange(e, "password")} />
                        <div className="form-group">
                            <label className="checkbox-label">
                                <input type="checkbox" />
                                <span>Remember me for 30 days</span>
                            </label>
                        </div>
                        <Button type="submit" variant="btn btn-primary btn-full" label=" Sign In" />
                    </form>


                    <div className="auth-divider">
                        <span>Or continue with</span>
                    </div>

                    <div className="auth-social">
                        <button className="social-btn">Google</button>
                        <button className="social-btn">GitHub</button>
                    </div>

                    <div className="auth-footer">
                        <p>
                            Don&apos;t have an account?{" "}
                            <Link to="/SignUp" className="link">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            <div className="auth-right">
                <div className="auth-visual">
                    <div className="visual-content">
                        <h2>Professional Link Management</h2>
                        <p>
                            Join thousands of businesses using Zurix to optimize their link
                            strategy and track performance.
                        </p>

                        <div className="visual-features">
                            {[
                                "Lightning-fast link shortening",
                                "Advanced analytics & insights",
                                "Custom domains & branding",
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

export default Login;
