import { motion } from "motion/react";
import { Mail, Lock, Eye, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import authApi from "../api/auth";
// ADD these two lines after your existing imports
import { useAuth } from "../context/AuthContext";


export default function Login() {
    const navigate = useNavigate();

    const { setUser } = useAuth(); 
    const [usernameOrEmail, setUsernameOrEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);


    async function handleLogin() {
        setError(null);
        setLoading(true);
        try {
            await authApi.login({ usernameOrEmail, password });

            const me = await authApi.getMe();  // 👈 use this instead
            
            setUser(me);
            navigate("/");
} catch (err: any) {
            setError(err.message || "Login failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen relative flex items-center justify-center p-6 bg-brand-bg overflow-hidden">
            {/* Background Waves Effect */}
            <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                    background: `
            radial-gradient(circle at 50% 50%, transparent 20%, var(--color-brand-bg) 80%),
            repeating-radial-gradient(
              circle at 50% 50%,
              rgba(0, 0, 0, 0.03) 0,
              rgba(0, 0, 0, 0.03) 1px,
              transparent 1px,
              transparent 40px
            )
          `
                }}
            />

            <div className="w-full max-w-md relative z-10 flex flex-col items-center">
                {/* Logo Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center mb-10"
                >

                    <h1 className="text-4xl font-display uppercase tracking-widest mb-2 text-brand-ink cursor-pointer" onClick={() => navigate('/')}>
                        Venue.in
                    </h1>
                    <p className="text-[10px] font-tech font-bold uppercase tracking-[0.3em] text-brand-accent">
                        Login
                    </p>
                </motion.div>

                {/* Login Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="w-full bg-white rounded-2xl shadow-xl overflow-hidden"
                >
                    {/* Gold Top Border Accent inside card or as border */}
                    <div className="h-1 w-full bg-brand-accent" />

                    <div className="p-8 sm:p-10 flex flex-col gap-6">

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-tech">
                                Email Address or Username
                            </label>
                            <div className="relative flex items-center">
                                <Mail className="absolute left-4 w-4 h-4 text-gray-400" />
                                <input
                                    type="email"
                                    placeholder="name@prestige.com"
                                    className="w-full bg-gray-50/50 border border-gray-100 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-accent focus:bg-white transition-all text-brand-ink placeholder:text-gray-400"
                                    value={usernameOrEmail}
                                    onChange={(e) => setUsernameOrEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <div className="flex justify-between items-center">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-tech">
                                    Password
                                </label>
                                <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-brand-accent hover:text-brand-ink transition-colors font-tech">
                                    Forgot?
                                </a>
                            </div>
                            <div className="relative flex items-center">
                                <Lock className="absolute left-4 w-4 h-4 text-gray-400" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="w-full bg-gray-50/50 border border-gray-100 rounded-xl py-3 pl-11 pr-11 text-sm outline-none focus:border-brand-accent focus:bg-white transition-all text-brand-ink placeholder:tracking-[0.2em]"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="absolute right-4 text-gray-400 hover:text-brand-ink transition-colors"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    <Eye className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <button
                            className="w-full bg-brand-ink text-white rounded-xl py-4 mt-2 hover:bg-black transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-black/5 hover:shadow-black/10"
                            onClick={handleLogin}
                            disabled={loading}
                        >
                            <span className="text-xs font-bold uppercase tracking-[0.2em]">
                                {loading ? "Signing In..." : "Sign In"}
                            </span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                                <path d="M5 12h14"></path>
                                <path d="m12 5 7 7-7 7"></path>
                            </svg>
                        </button>

                        {error && (
                            <p className="text-xs text-red-500 mt-2 text-center">
                                {error}
                            </p>
                        )}

                    </div>

                    <div className="border-t border-gray-100 p-6 text-center bg-gray-50/30">
                        <p className="text-xs text-gray-400 font-medium">
                            Don't have account ? <span className="text-brand-accent font-bold hover:text-brand-ink transition-colors cursor-pointer" onClick={() => navigate('/signup')}> Make a Account </span>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

