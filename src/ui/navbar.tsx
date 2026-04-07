import { motion } from "motion/react";
import { Menu, X, LogOut, User } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import authApi from "../api/auth";
import venueLogo from "./home/venue-logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isAdmin = Boolean(
    user &&
      (user.isAdmin === true ||
        (typeof user.role === "string" && user.role.toLowerCase().includes("admin")))
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("venue-theme");
    if (stored === "dark") {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("theme-dark");
      localStorage.setItem("venue-theme", "dark");
    } else {
      root.classList.remove("theme-dark");
      localStorage.setItem("venue-theme", "light");
    }
  }, [darkMode]);

  async function handleLogout() {
    try {
      await authApi.logout();
    } catch (_) {}
    logout();
    navigate("/");
  }

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}
        >
          <img
            src={venueLogo}
            alt="Venue.in Logo"
            className="h-8 md:h-10 w-auto object-contain transition-all duration-300 hover:opacity-80"
          />
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide uppercase">
          <button className="hover:text-brand-accent transition-colors" onClick={() => navigate("/")}>Home</button>
          <button className="hover:text-brand-accent transition-colors" onClick={() => navigate("/explore")}>Explore</button>
          <button className="hover:text-brand-accent transition-colors" onClick={() => navigate("/about")}>About</button>
          <button className="hover:text-brand-accent transition-colors" onClick={() => navigate("/list-venue")}>List a Venue</button>
          {isAdmin && (
            <button className="hover:text-brand-accent transition-colors" onClick={() => navigate("/admin/venue-requests")}>
              Venue Requests
            </button>
          )}
        </div>

        {/* RIGHT SIDE � changes based on login state */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            // ? LOGGED IN � show username + logout
            <>
              <div className="flex items-center gap-2 text-sm font-medium text-brand-ink">
                <div className="w-8 h-8 rounded-full bg-brand-accent/10 flex items-center justify-center">
                  <User className="w-4 h-4 text-brand-accent" />
                </div>
                <button className="hover:text-brand-accent transition-colors" onClick={() => navigate("/profile")}
                >
                  {user.userName}
                </button>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-red-500 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Log Out
              </button>
            </>
          ) : (
            // ? NOT LOGGED IN � show login + signup
            <>
              <button className="text-sm font-medium cursor-pointer" onClick={() => navigate("/login")}>Log In</button>
              <button className="pill-button bg-brand-ink text-white hover:bg-brand-accent cursor-pointer" onClick={() => navigate("/signup")}
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-6 md:hidden shadow-xl"
        >
          <button className="text-lg font-display text-left uppercase" onClick={() => { navigate("/"); setMobileMenuOpen(false); }}>Home</button>
          <button className="text-lg font-display text-left uppercase" onClick={() => { navigate("/explore"); setMobileMenuOpen(false); }}>Explore</button>
          <button className="text-lg font-display text-left uppercase" onClick={() => { navigate("/about"); setMobileMenuOpen(false); }}>About</button>
          <button className="text-lg font-display text-left uppercase" onClick={() => { navigate("/list-venue"); setMobileMenuOpen(false); }}>List a Venue</button>
          {isAdmin && (
            <button className="text-lg font-display text-left uppercase" onClick={() => { navigate("/admin/venue-requests"); setMobileMenuOpen(false); }}>
              Venue Requests
            </button>
          )}
          {user ? (
            <>
              <button className="text-lg font-display text-left uppercase text-brand-accent" onClick={() => { navigate("/profile"); setMobileMenuOpen(false); }}>
                {user.userName}
              </button>
              <button className="text-lg font-display text-left uppercase text-red-400" onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>Log Out</button>
            </>
          ) : (
            <>
              <button className="text-lg font-display text-left uppercase" onClick={() => { navigate("/login"); setMobileMenuOpen(false); }}>Log In</button>
              <button className="pill-button bg-brand-ink text-white justify-center uppercase" onClick={() => { navigate("/signup"); setMobileMenuOpen(false); }}>Get Started</button>
            </>
          )}
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
