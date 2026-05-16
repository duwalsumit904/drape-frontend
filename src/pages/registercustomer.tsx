import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Loader2 } from "lucide-react"

import { useAuth } from "@/hooks/useAuth"

export default function RegisterPage() {

    const {
        register,
        loading,
        error
    } = useAuth()

    const [email, setEmail] =
        useState("")

    const [password, setPassword] =
        useState("")

    const [fullName, setFullName] =
        useState("")

    const [phone, setPhone] =
        useState("")

    const handleSubmit = async (
        e: React.FormEvent
    ) => {

        e.preventDefault()

        await register(
            email,
            password,
            fullName,
            phone
        )
    }

    return (
        <>
            <style>{`

                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Jost:wght@300;400;500&display=swap');

                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                }

                .register-root {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background:
                        radial-gradient(circle at top left,
                        rgba(200,169,110,0.08),
                        transparent 35%),

                        radial-gradient(circle at bottom right,
                        rgba(200,169,110,0.05),
                        transparent 40%),

                        #0d0b08;

                    padding: 24px;
                    font-family: 'Jost', sans-serif;
                }

                .register-card {
                    width: 100%;
                    max-width: 460px;

                    background:
                        linear-gradient(
                            145deg,
                            #1d1812,
                            #15110d
                        );

                    border:
                        1px solid rgba(200,169,110,0.15);

                    padding: 48px 42px;

                    box-shadow:
                        0 40px 80px rgba(0,0,0,0.65);

                    position: relative;
                    overflow: hidden;
                }

                .register-card::before {
                    content: "";

                    position: absolute;
                    inset: 0;

                    background:
                        linear-gradient(
                            135deg,
                            rgba(255,255,255,0.03),
                            transparent
                        );

                    pointer-events: none;
                }

                .logo {
                    text-align: center;
                    margin-bottom: 40px;
                }

                .logo h1 {
                    margin: 0;

                    font-family:
                        'Cormorant Garamond',
                        serif;

                    font-size: 42px;

                    font-weight: 300;

                    letter-spacing: 0.28em;

                    text-transform: uppercase;

                    color: #e8dcc8;
                }

                .logo p {
                    margin-top: 10px;

                    font-size: 10px;

                    letter-spacing: 0.3em;

                    text-transform: uppercase;

                    color:
                        rgba(200,169,110,0.65);
                }

                .section-title {
                    text-align: center;

                    margin-bottom: 30px;

                    font-family:
                        'Cormorant Garamond',
                        serif;

                    font-size: 18px;

                    font-style: italic;

                    color:
                        rgba(232,220,200,0.6);
                }

                .field-group {
                    margin-bottom: 22px;
                }

                .field-label {
                    display: block;

                    margin-bottom: 8px;

                    font-size: 10px;

                    letter-spacing: 0.22em;

                    text-transform: uppercase;

                    color:
                        rgba(200,169,110,0.7);
                }

                .field-input {
                    width: 100%;

                    background:
                        rgba(255,255,255,0.03);

                    border: none;

                    border-bottom:
                        1px solid rgba(200,169,110,0.22);

                    padding:
                        12px 0;

                    color: #e8dcc8;

                    font-size: 14px;

                    outline: none;

                    transition:
                        border-color 0.25s,
                        background 0.25s;
                }

                .field-input:focus {
                    border-bottom-color:
                        rgba(200,169,110,0.8);

                    background:
                        rgba(200,169,110,0.03);
                }

                .field-input::placeholder {
                    color:
                        rgba(232,220,200,0.18);

                    font-style: italic;
                }

                .submit-btn {
                    width: 100%;

                    margin-top: 12px;

                    border: none;

                    padding: 15px;

                    cursor: pointer;

                    background:
                        linear-gradient(
                            135deg,
                            #c8a96e,
                            #a8874e
                        );

                    color: #0d0b08;

                    text-transform: uppercase;

                    letter-spacing: 0.32em;

                    font-size: 10px;

                    font-weight: 500;

                    display: flex;

                    align-items: center;

                    justify-content: center;

                    gap: 10px;

                    transition:
                        transform 0.2s,
                        opacity 0.2s;
                }

                .submit-btn:hover:not(:disabled) {
                    transform: translateY(-1px);
                }

                .submit-btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }

                .api-error {
                    margin-bottom: 20px;

                    padding: 12px;

                    border-left:
                        2px solid #c87a70;

                    background:
                        rgba(200,80,70,0.08);

                    color: #c87a70;

                    font-size: 12px;
                }

                .footer {
                    margin-top: 28px;
                    text-align: center;
                }

                .footer p {
                    font-size: 10px;

                    letter-spacing: 0.18em;

                    text-transform: uppercase;

                    color:
                        rgba(232,220,200,0.35);
                }

                .footer a {
                    margin-left: 6px;

                    color:
                        rgba(200,169,110,0.75);

                    text-decoration: none;
                }

                .footer a:hover {
                    color:
                        rgba(200,169,110,1);
                }

            `}</style>

            <div className="register-root">

                <div className="register-card">

                    <div className="logo">
                        <h1>Drape</h1>
                        <p>Curated Fashion & Style</p>
                    </div>

                    <div className="section-title">
                        Begin your curated journey
                    </div>

                    {error && (
                        <div className="api-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="field-group">
                            <label className="field-label">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="John Doe"
                                className="field-input"
                                value={fullName}
                                onChange={(e) =>
                                    setFullName(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="field-group">
                            <label className="field-label">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="field-input"
                                value={email}
                                onChange={(e) =>
                                    setEmail(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="field-group">
                            <label className="field-label">
                                Phone Number
                            </label>

                            <input
                                type="text"
                                placeholder="+977..."
                                className="field-input"
                                value={phone}
                                onChange={(e) =>
                                    setPhone(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="field-group">
                            <label className="field-label">
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="••••••••"
                                className="field-input"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={loading}
                        >

                            {loading ? (
                                <>
                                    <Loader2
                                        size={14}
                                        style={{
                                            animation:
                                                "spin 1s linear infinite"
                                        }}
                                    />

                                    <span>
                                        Creating Account
                                    </span>
                                </>
                            ) : (
                                <>
                                    <span>
                                        Join The Atelier
                                    </span>

                                    <ArrowRight size={14} />
                                </>
                            )}

                        </button>

                    </form>

                    <div className="footer">
                        <p>
                            Already have an account?

                            <Link to="/">
                                Sign In
                            </Link>
                        </p>
                    </div>

                </div>

            </div>
        </>
    )
}