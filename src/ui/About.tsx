import { motion } from "motion/react";
import { ArrowRight, Star, Heart, Shield, Globe, Users, Target, Zap } from "lucide-react";
import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const About = () => {
    const navigate = useNavigate();

    // ensure page starts at top when component mounts
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const stats = [
        { label: "Curated Venues", value: "500+", icon: <Target className="w-5 h-5" /> },
        { label: "Bookings", value: "10k+", icon: <Zap className="w-5 h-5" /> },
        { label: "Happy Hosts", value: "2.5k+", icon: <Heart className="w-5 h-5" /> },
        { label: "Cities Globally", value: "50+", icon: <Globe className="w-5 h-5" /> },
    ];

    const team = [
        { name: "Julian Thorne", role: "Founder & CEO", image: "https://picsum.photos/seed/p1/400/500" },
        { name: "Elena Rossi", role: "Curation Director", image: "https://picsum.photos/seed/p2/400/500" },
        { name: "Marcus Chen", role: "Community Lead", image: "https://picsum.photos/seed/p3/400/500" },
        { name: "Sarah Jenkins", role: "Experience Design", image: "https://picsum.photos/seed/p4/400/500" },
    ];

    return (
        <div className="min-h-screen bg-brand-bg">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <nav className="flex items-center gap-2 text-xs font-tech uppercase tracking-[0.2em] text-brand-accent mb-6">
                            <span className="cursor-pointer hover:text-brand-ink transition-colors" onClick={() => navigate('/')}>Home</span>
                            <span className="text-gray-300">/</span>
                            <span className="text-brand-ink font-bold">About</span>
                        </nav>
                        <h1 className="text-7xl md:text-8xl font-display leading-[0.9] tracking-tighter mb-8">
                            Revolutionizing <br />
                            <span className="italic text-brand-accent">Creative</span> <br />
                            Environments.
                        </h1>
                        <p className="text-lg text-gray-600 max-w-md mb-10 leading-relaxed">
                            At VENUE, we believe the right space can transform an idea into a masterpiece.
                            We curate the world's most inspiring locations for artists, makers, and visionaries.
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-brand-bg overflow-hidden">
                                        <img src={`https://picsum.photos/seed/avatar${i}/100/100`} alt="Avatar" />
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-brand-accent text-brand-accent" />)}
                                </div>
                                <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">Trusted by 10k+ Creators</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2 }}
                        className="relative"
                    >
                        <div className="relative z-10 grid grid-cols-2 gap-4">
                            <img
                                src="https://picsum.photos/seed/about1/600/800"
                                alt="Studio Space"
                                className="rounded-[30px] shadow-2xl w-full aspect-[3/4] object-cover mt-12"
                                referrerPolicy="no-referrer"
                            />
                            <img
                                src="https://picsum.photos/seed/about2/600/800"
                                alt="Gallery Space"
                                className="rounded-[30px] shadow-2xl w-full aspect-[3/4] object-cover"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        {/* Decorative circle from ref screenshot */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-accent rounded-full flex items-center justify-center text-white z-20 animate-pulse">
                            <ArrowRight className="w-8 h-8" />
                        </div>
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl -z-10" />
                    </motion.div>
                </div>
            </section>

            {/* Narrative Section */}
            <section className="py-20 bg-brand-ink text-white">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl lg:text-5xl font-display leading-tight italic"
                    >
                        "We are committed to revolutionizing the creator economy by providing seamless access
                        to sustainable, inspiring, and cost-effective spaces that bring bold visions to life."
                    </motion.p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="text-center group"
                            >
                                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-accent group-hover:text-white transition-all duration-500">
                                    {stat.icon}
                                </div>
                                <h3 className="text-5xl font-display font-bold mb-2 tracking-tighter">{stat.value}</h3>
                                <p className="text-xs font-tech uppercase tracking-[0.2em] text-gray-500">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-32 items-center">
                    <div className="relative">
                        <img
                            src="https://picsum.photos/seed/mission/800/600"
                            alt="Our Mission"
                            className="rounded-[40px] shadow-xl aspect-square object-cover"
                        />
                        <div className="absolute -bottom-10 -right-10 glass-card p-8 rounded-3xl max-w-[280px]">
                            <h4 className="font-display text-xl mb-4">Our Mission</h4>
                            <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                To empower every creator with the infrastructure they need to flourish, regardless of their scale.
                            </p>
                            <ul className="text-xs font-bold flex flex-col gap-2">
                                <li className="flex items-center gap-2 text-brand-accent"><Shield className="w-3 h-3" /> Integrity & Trust</li>
                                <li className="flex items-center gap-2 text-brand-accent"><Users className="w-3 h-3" /> Community First</li>
                            </ul>
                        </div>
                    </div>

                    <div className="relative">
                        <span className="text-xs font-tech uppercase tracking-[0.3em] text-brand-accent mb-4 block">Sustainable Growth</span>
                        <h2 className="text-6xl font-display mb-8">Our Vision</h2>
                        <p className="text-gray-600 mb-12 text-lg leading-relaxed">
                            We envision a world where physical barriers no longer limit creative expression.
                            By connecting underutilized spaces with talented individuals, we foster a more
                            dynamic and collaborative global culture.
                        </p>
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h5 className="font-bold mb-2">Modern Architecture</h5>
                                <p className="text-sm text-gray-500">Curating spaces that are as beautiful as they are functional.</p>
                            </div>
                            <div>
                                <h5 className="font-bold mb-2">Global Network</h5>
                                <p className="text-sm text-gray-500">Expanding to every creative hub across the globe.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent mb-4 block">The Pioneers</span>
                            <h2 className="text-6xl font-display">Crafting Excellence <br />as a <span className="italic">Team.</span></h2>
                        </div>
                        <button className="pill-button bg-brand-ink text-white hover:bg-brand-accent">
                            Join the team <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group"
                            >
                                <div className="relative overflow-hidden rounded-[30px] mb-6">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-brand-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                        {['IG', 'LN'].map(s => (
                                            <div key={s} className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[10px] font-bold hover:bg-brand-accent hover:text-white transition-all cursor-pointer">
                                                {s}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <h4 className="text-2xl font-display mb-1">{member.name}</h4>
                                <p className="text-xs font-tech uppercase tracking-widest text-gray-500">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 max-w-7xl mx-auto px-6">
                <div className="bg-brand-accent rounded-[60px] p-16 md:p-24 text-center relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-5xl md:text-7xl font-display text-white mb-8">Ready to find <br /><span className="italic">your</span> space?</h2>
                        <p className="text-white/80 text-lg mb-12">
                            Join thousands of creators who've found their perfect canvas on VENUE.
                            Start your journey today.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button className="pill-button bg-white text-brand-ink hover:bg-brand-ink hover:text-white" onClick={() => navigate('/explore')}>
                                Explore Venues <ArrowRight className="w-4 h-4" />
                            </button>
                            <button className="pill-button border border-white/20 text-white hover:bg-white hover:text-brand-ink" onClick={() => navigate('/signup')}>
                                List your Space
                            </button>
                        </div>
                    </div>
                    {/* Decorative bits */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-ink/5 rounded-full blur-3xl" />
                </div>
            </section>

            <footer className="bg-brand-bg py-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-brand-ink rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-brand-bg rounded-full" />
                        </div>
                        <span className="font-display text-xl font-bold tracking-tighter">VENUE</span>
                    </div>
                    <p className="text-xs text-gray-400">© 2026 VENUE Spaces Inc. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default About;
