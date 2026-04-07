import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import venueLogo from "./home/venue-logo.png";

const Footer = ({ variant = 'default' }: { variant?: 'default' | 'dark' }) => {
    const navigate = useNavigate();
    const isDark = variant === 'dark';

    return (
        <footer className={`pt-32 pb-12 transition-all duration-500 ${isDark ? "bg-black text-white border-t border-white/5" : "bg-brand-bg text-brand-ink border-t border-gray-100"}`}>
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20 text-center md:text-left">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="col-span-1 md:col-span-1"
                >
                    <div className="flex items-center justify-center md:justify-start mb-6">
                        <img 
                            src={venueLogo}
                            alt="Venue.in Logo" 
                            className="h-8 md:h-10 w-auto object-contain transition-all duration-300"
                        />
                    </div>
                    <p className={`text-sm leading-relaxed mb-8 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        The world's most creative spaces, curated for your next big idea.
                    </p>
                    <div className="flex justify-center md:justify-start gap-4">
                        {['IG', 'TW', 'FB', 'LI'].map(s => (
                            <a key={s} href="#" className={`w-8 h-8 border rounded-full flex items-center justify-center text-[10px] font-bold hover:bg-brand-accent hover:text-white transition-all ${isDark ? 'border-white/10 text-gray-400' : 'border-gray-200 text-gray-500'}`}>
                                {s}
                            </a>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    <h4 className={`text-[11px] font-bold uppercase tracking-[0.2em] mb-6 ${isDark ? 'text-white' : 'text-brand-ink'}`}>Platform</h4>
                    <ul className={`flex flex-col gap-4 text-[13px] ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                        <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="hover:text-brand-accent transition-colors">Explore Spaces</a></li>
                        <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="hover:text-brand-accent transition-colors">How it Works</a></li>
                        <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="hover:text-brand-accent transition-colors">Pricing</a></li>
                        <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="hover:text-brand-accent transition-colors">Safety</a></li>
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <h4 className={`text-[11px] font-bold uppercase tracking-[0.2em] mb-6 ${isDark ? 'text-white' : 'text-brand-ink'}`}>Company</h4>
                    <ul className={`flex flex-col gap-4 text-[13px] ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                        <li><a href="#" onClick={() => navigate('/about')} className="hover:text-brand-accent transition-colors">About Us</a></li>
                        <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="hover:text-brand-accent transition-colors">Careers</a></li>
                        <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="hover:text-brand-accent transition-colors">Press</a></li>
                        <li><a href="#" onClick={(e)=>{e.preventDefault(); navigate('/about');}} className="hover:text-brand-accent transition-colors">Contact</a></li>
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    <h4 className={`text-[11px] font-bold uppercase tracking-[0.2em] mb-6 ${isDark ? 'text-white' : 'text-brand-ink'}`}>Newsletter</h4>
                    <p className={`text-[13px] mb-6 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Get curated spaces in your inbox.</p>
                    <div className="flex gap-2">
                        <input type="email" placeholder="Email address" className={`rounded-xl px-4 py-3 text-sm w-full outline-none transition-all ${isDark ? 'bg-white/5 border-white/10 text-white focus:border-brand-accent' : 'bg-white border-gray-200 text-brand-ink focus:border-brand-accent'}`} />
                        <button className="bg-brand-ink text-white p-3 rounded-xl hover:bg-brand-accent transition-all duration-300">
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            </div>

            <div className={`max-w-7xl mx-auto px-6 pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-6 ${isDark ? 'border-white/5' : 'border-gray-100'}`}>
                <p className="text-[10px] text-gray-500 font-medium tracking-wide">© 2026 VENUE INC. ALL RIGHTS RESERVED.</p>
                <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-brand-accent transition-colors">Cookie Policy</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
