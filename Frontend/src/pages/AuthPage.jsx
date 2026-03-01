import React, { useState } from "react";
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, Loader2 } from "lucide-react";

export default function AuthPage({ mode = "login" }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const isLogin = mode === "login";

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate auth API delay
        setTimeout(() => {
            setLoading(false);
            // Redirect to dashboard on success
            navigate("/dashboard");
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex font-sans">

            {/* Left side: Authenticaton Form */}
            <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:flex-none lg:w-1/2 lg:px-20 xl:px-24">

                {/* Back to Home & Logo */}
                <div className="absolute top-8 left-8">
                    <Link to="/" className="flex items-center gap-2 transition hover:opacity-80">
                        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-black text-white shadow-sm">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <span className="text-xl font-black tracking-tighter text-black">
                            leadFind
                        </span>
                    </Link>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto w-full max-w-sm lg:w-96"
                >
                    <div>
                        <h2 className="text-3xl font-black tracking-tight text-neutral-900">
                            {isLogin ? "Welcome back" : "Create an account"}
                        </h2>
                        <p className="mt-2 text-sm text-neutral-500 font-medium">
                            {isLogin ? "Enter your details to access your dashboard." : "Start your 3-day free trial. No credit card required."}
                        </p>
                    </div>

                    <div className="mt-10">
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {!isLogin && (
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <User className="h-5 w-5 text-neutral-300" />
                                        </div>
                                        <input
                                            type="text"
                                            className="block w-full pl-10 rounded-xl border border-neutral-200 bg-neutral-50 py-3 text-sm font-semibold text-neutral-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/10 transition-all"
                                            placeholder="John Doe"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required={!isLogin}
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2">
                                    Email address
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-neutral-300" />
                                    </div>
                                    <input
                                        type="email"
                                        className="block w-full pl-10 rounded-xl border border-neutral-200 bg-neutral-50 py-3 text-sm font-semibold text-neutral-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/10 transition-all"
                                        placeholder="john@company.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-neutral-500 uppercase tracking-widest mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-neutral-300" />
                                    </div>
                                    <input
                                        type="password"
                                        className="block w-full pl-10 rounded-xl border border-neutral-200 bg-neutral-50 py-3 text-sm font-semibold text-neutral-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/10 transition-all"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {isLogin && (
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <input
                                            id="remember-me"
                                            name="remember-me"
                                            type="checkbox"
                                            className="h-4 w-4 rounded border-neutral-300 text-violet-600 focus:ring-violet-500"
                                        />
                                        <label htmlFor="remember-me" className="ml-2 block text-sm text-neutral-900 font-medium">
                                            Remember me
                                        </label>
                                    </div>

                                    <div className="text-sm">
                                        <a href="#" className="font-bold text-violet-600 hover:text-violet-500">
                                            Forgot password?
                                        </a>
                                    </div>
                                </div>
                            )}

                            <div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full h-12 justify-center items-center gap-2 rounded-xl bg-black px-3 py-1.5 text-sm font-bold leading-6 text-white shadow-sm hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition hover:-translate-y-0.5"
                                >
                                    {loading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        <>
                                            {isLogin ? "Sign in" : "Create account"} <ArrowRight className="h-4 w-4" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-sm font-medium text-neutral-500">
                                {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                                <Link
                                    to={isLogin ? "/signup" : "/login"}
                                    className="font-bold leading-6 text-violet-600 hover:text-violet-500 transition"
                                >
                                    {isLogin ? "Start free trial" : "Sign in here"}
                                </Link>
                            </p>
                        </div>

                    </div>
                </motion.div>
            </div>

            {/* Right side: Image Panel */}
            <div className="relative hidden w-0 flex-1 lg:block bg-neutral-900 overflow-hidden">
                {/* Animated abstract gradient shapes */}
                <div className="absolute top-0 right-1/4 h-[400px] w-[500px] opacity-40 blur-[120px] rounded-full bg-violet-600 pointer-events-none" />
                <div className="absolute bottom-0 left-0 h-[500px] w-[500px] opacity-30 blur-[120px] rounded-full bg-blue-600 pointer-events-none" />

                <div className="absolute inset-0 flex flex-col justify-center px-24 z-10 text-white">
                    <h2 className="text-4xl font-black mb-6 leading-tight">
                        "We previously hand-scraped leads from Maps. With leadFind it takes 5 minutes. The 30+ hour saving per month is insane."
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-xl bg-violet-500/30 flex items-center justify-center font-black text-xl border border-violet-400 backdrop-blur-sm">
                            A
                        </div>
                        <div>
                            <div className="font-bold text-lg">Alex Mercer</div>
                            <div className="text-violet-200 font-medium">Founder, Zenith Media</div>
                        </div>
                    </div>

                    <div className="flex gap-2 mt-12 mb-4 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                    <div className="font-bold tracking-widest uppercase text-xs opacity-70">
                        Rated 4.9/5 by 3,000+ Agencies
                    </div>
                </div>
            </div>
        </div>
    );
}
