import { motion } from "motion/react";
import { Mail, Lock, Eye, ShieldCheck, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import authApi from "../api/auth";
import { useAuth } from "../context/AuthContext";


export default function Signup() {
    const navigate = useNavigate();
    const { setUser } = useAuth();


    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [needsVerification, setNeedsVerification] = useState(false);
    const [verifyCode, setVerifyCode] = useState("");
    const [createdUserEmail, setCreatedUserEmail] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    async function handleSignup() {
        setError(null);
        setSuccess(null);

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
          const createdUser = await authApi.register({
            userName: fullName,
            email,
            password,
          });

          // Require verification before logging in — show code input
          setCreatedUserEmail(createdUser.email || email);
          setNeedsVerification(true);
          setSuccess("Account created. Please enter the verification code sent to your email.");
        } catch (err: any) {
          const msg = err?.message || "";

          if (msg.includes("Email already registered")) {
            setError("This email is already registered. Please log in or use a different email address.");
          } else if (msg.includes("Username already registered")) {
            setError("This username is already taken. Please log in if it's yours, or choose another username.");
          } else {
            setError(msg || "Signup failed. Please check your details and try again.");
          }
        } finally {
          setLoading(false);
        }
    }

      async function handleVerify() {
        setError(null);
        setLoading(true);
        try {
          if (!createdUserEmail) throw new Error("Missing email for verification");
          await authApi.verifyUser({ email: createdUserEmail, verifyCode });

          // now login and set user
          await authApi.login({ usernameOrEmail: createdUserEmail, password });
          const me = await authApi.getMe();
          setUser(me);
          setSuccess("Account verified — redirecting to home...");
          setTimeout(() => navigate("/"), 800);
        } catch (err: any) {
          setError(err?.message || "Verification failed. Please check your code and try again.");
        } finally {
          setLoading(false);
        }
      }
    return (
      <div className="min-h-screen relative flex items-center justify-center p-6 bg-brand-bg overflow-hidden py-24">
        {/* Background Waves Effect */}
        <div
          className="fixed inset-0 pointer-events-none opacity-40"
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
          `,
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
            <h1
              className="text-4xl font-display uppercase tracking-widest mb-2 text-brand-ink cursor-pointer"
              onClick={() => navigate("/")}
            >
              Venue.in
            </h1>
            <p className="text-[10px] font-tech font-bold uppercase tracking-[0.3em] text-brand-accent">
              Create Account
            </p>
          </motion.div>

          {/* Signup Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden"
          >
            {/* Gold Top Border Accent inside card */}
            <div className="h-1 w-full bg-brand-accent" />

            <div className="p-8 sm:p-10 flex flex-col gap-6">
              {!needsVerification ? (
                <>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-tech flex justify-between">
                      <span>Full Name</span>
                      <span className="text-brand-accent/60 font-medium tracking-normal">
                        *Required
                      </span>
                    </label>
                    <div className="relative flex items-center">
                      <User className="absolute left-4 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-accent focus:bg-white focus:ring-4 focus:ring-brand-accent/5 transition-all text-brand-ink placeholder:text-gray-400"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-tech flex justify-between">
                      <span>Email Address</span>
                      <span className="text-brand-accent/60 font-medium tracking-normal">
                        *Required
                      </span>
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-4 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        placeholder="name@prestige.com"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-accent focus:bg-white focus:ring-4 focus:ring-brand-accent/5 transition-all text-brand-ink placeholder:text-gray-400"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-tech flex justify-between">
                      <span>Password</span>
                      <span className="text-brand-accent/60 font-medium tracking-normal">
                        *Required
                      </span>
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="absolute left-4 w-4 h-4 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-xl py-3 pl-11 pr-11 text-sm outline-none focus:border-brand-accent focus:bg-white focus:ring-4 focus:ring-brand-accent/5 transition-all text-brand-ink placeholder:tracking-[0.2em]"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="absolute right-4 text-gray-400 hover:text-brand-ink transition-colors"
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-tech justify-between flex">
                      <span>Confirm Password</span>
                    </label>
                    <div className="relative flex items-center">
                      <Lock className="absolute left-4 w-4 h-4 text-gray-400" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-xl py-3 pl-11 pr-11 text-sm outline-none focus:border-brand-accent focus:bg-white focus:ring-4 focus:ring-brand-accent/5 transition-all text-brand-ink placeholder:tracking-[0.2em]"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="absolute right-4 text-gray-400 hover:text-brand-ink transition-colors"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-tech">
                    Verification Code
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-xl py-3 pl-4 pr-4 text-sm outline-none focus:border-brand-accent focus:bg-white focus:ring-4 focus:ring-brand-accent/5 transition-all text-brand-ink placeholder:text-gray-400"
                      value={verifyCode}
                      onChange={(e) => setVerifyCode(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {!needsVerification ? (
                <button
                  className="w-full bg-brand-ink text-white rounded-xl py-4 mt-6 hover:bg-black transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-brand-ink/10 hover:shadow-brand-ink/20 transform hover:-translate-y-[1px]"
                  onClick={handleSignup}
                  disabled={loading}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">
                    {loading ? "Creating..." : "Create Account"}
                  </span>
                </button>
              ) : (
                <button
                  className="w-full bg-brand-ink text-white rounded-xl py-4 mt-6 hover:bg-black transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-brand-ink/10 hover:shadow-brand-ink/20 transform hover:-translate-y-[1px]"
                  onClick={handleVerify}
                  disabled={loading}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">
                    {loading ? "Verifying..." : "Verify Account"}
                  </span>
                </button>
              )}

              {error && (
                <p className="text-xs text-red-500 mt-2 text-center">{error}</p>
              )}

              {success && (
                <p className="text-xs text-brand-accent font-bold mt-2 text-center">
                  {success}
                </p>
              )}
            </div>

            <div className="border-t border-gray-100 bg-gray-50/30 p-6 text-center">
              <p className="text-xs text-gray-400 font-medium">
                Already have an account?{" "}
                <span
                  className="text-brand-accent font-bold hover:text-brand-ink transition-colors cursor-pointer"
                  onClick={() => navigate("/login")}
                >
                  Sign In
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
}
