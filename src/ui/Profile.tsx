import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Calendar,
  Heart,
  Mail,
  MapPin,
  ShieldAlert,
  Users,
} from "lucide-react";
import Navbar from "./navbar";
import { useAuth } from "../context/AuthContext";
import venuesApi from "@/api/venues";
import { useVenueLikes } from "@/hooks/useVenueLikes";

export default function Profile() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { likedIds } = useVenueLikes();
  const [likedVenues, setLikedVenues] = useState<any[]>([]);
  const [likesLoading, setLikesLoading] = useState(false);
  const initials = useMemo(() => {
    if (!user?.userName) return "U";
    const parts = user.userName.trim().split(" ");
    const first = parts[0]?.[0] ?? "U";
    const last = parts.length > 1 ? parts[parts.length - 1]?.[0] : "";
    return `${first}${last}`.toUpperCase();
  }, [user?.userName]);

  useEffect(() => {
    if (!user) return;
    setLikesLoading(true);
    const likedSet = new Set(likedIds);
    venuesApi
      .listMyVenues()
      .then((list) => {
        const filtered = list.filter((v) => likedSet.has(String(v.id)));
        setLikedVenues(filtered);
      })
      .catch(() => setLikedVenues([]))
      .finally(() => setLikesLoading(false));
  }, [user, likedIds]);

  if (loading) {
    return <div className="min-h-screen bg-brand-bg" />;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-bg">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 pt-36 pb-16">
          <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center shadow-sm">
            <h1 className="text-3xl font-display text-brand-ink mb-3">Your Profile</h1>
            <p className="text-sm text-gray-500 mb-6">Sign in to view your profile dashboard.</p>
            <button
              className="pill-button bg-brand-ink text-white mx-auto hover:bg-brand-accent"
              onClick={() => navigate("/login")}
            >
              Go To Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg relative overflow-hidden">
      <div className="absolute -top-40 -right-48 h-96 w-96 rounded-full bg-brand-accent/15 blur-3xl" />
      <div className="absolute top-32 -left-48 h-[28rem] w-[28rem] rounded-full bg-indigo-200/60 blur-3xl" />
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-16 relative z-10">
        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-48 md:h-56 bg-gradient-to-r from-indigo-200 via-slate-200 to-brand-accent/30 relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.6),_transparent_55%)]" />
            <div className="absolute right-6 top-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-500">
              <Calendar className="w-4 h-4 text-brand-accent" />
              Member since 2025
            </div>
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0">
              <div className="h-28 w-28 md:h-32 md:w-32 rounded-full bg-white shadow-lg flex items-center justify-center border-4 border-white">
                <div className="h-24 w-24 md:h-28 md:w-28 rounded-full bg-brand-ink/90 text-white flex items-center justify-center text-3xl font-semibold">
                  {initials}
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 md:px-10 pb-10 pt-16 md:pt-20">
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:pl-36">
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
                  <h1 className="text-3xl md:text-4xl font-display text-brand-ink">{user.userName}</h1>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-brand-accent/10 text-brand-accent">
                    {user.isVerified ? "Verified" : "Unverified"}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2 max-w-xl">
                  Designing unforgettable celebrations, curating dreamy venues, and sharing tips for timeless events.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-brand-accent" /> Bengaluru, IN
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Mail className="w-4 h-4 text-brand-accent" /> {user.email}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    {user.isVerified ? (
                      <BadgeCheck className="w-4 h-4 text-green-500" />
                    ) : (
                      <ShieldAlert className="w-4 h-4 text-amber-500" />
                    )}
                    {user.isVerified ? "Email verified" : "Email pending"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 w-full md:w-auto justify-center md:justify-start">
                <button className="pill-button bg-brand-ink text-white hover:bg-brand-accent">
                  Edit Profile
                </button>
                <button className="pill-button bg-white border border-gray-200 text-brand-ink hover:border-brand-accent">
                  Share
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-gray-100 p-4 text-center">
                <p className="text-2xl font-semibold text-brand-ink">{likedVenues.length}</p>
                <p className="text-xs uppercase tracking-widest text-gray-400">Liked Venues</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4 text-center">
                <p className="text-2xl font-semibold text-brand-ink">3.5K</p>
                <p className="text-xs uppercase tracking-widest text-gray-400">Followers</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4 text-center">
                <p className="text-2xl font-semibold text-brand-ink">2.6K</p>
                <p className="text-xs uppercase tracking-widest text-gray-400">Following</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4 text-center">
                <p className="text-2xl font-semibold text-brand-ink">18</p>
                <p className="text-xs uppercase tracking-widest text-gray-400">Stories</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-6 text-sm font-semibold text-gray-500">
              <button className="px-4 py-2 rounded-full bg-brand-accent/10 text-brand-accent">Profile</button>
              <button className="px-4 py-2 rounded-full hover:bg-gray-100">Followers</button>
              <button className="px-4 py-2 rounded-full hover:bg-gray-100">Friends</button>
              <button className="px-4 py-2 rounded-full hover:bg-gray-100">Gallery</button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.05fr_1.6fr] gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-display text-brand-ink mb-4">Introduction</h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                Hello! I help couples discover unforgettable venues and plan seamless celebrations.
                My focus is on elegant spaces, thoughtful details, and stress-free bookings.
              </p>
              <div className="mt-5 space-y-3 text-sm text-gray-500">
                <p className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-brand-accent" /> Venue Curator
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-accent" /> Bengaluru, India
                </p>
                <p className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-brand-accent" /> {likedVenues.length} saved venues
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-display text-brand-ink mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="pill-button bg-brand-ink text-white hover:bg-brand-accent">
                  Add Story
                </button>
                <button className="pill-button bg-white border border-gray-200 text-brand-ink hover:border-brand-accent">
                  New Post
                </button>
                <button className="pill-button bg-white border border-gray-200 text-brand-ink hover:border-brand-accent">
                  Update Bio
                </button>
                <button className="pill-button bg-white border border-gray-200 text-brand-ink hover:border-brand-accent">
                  Manage Likes
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-display text-brand-ink mb-4">Share Your Thoughts</h2>
              <div className="rounded-2xl border border-gray-100 p-4">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-brand-ink/90 text-white flex items-center justify-center text-sm font-semibold">
                    {initials}
                  </div>
                  <textarea
                    className="flex-1 resize-none border-0 focus:ring-0 text-sm text-gray-500 placeholder:text-gray-400"
                    placeholder="Share a venue, post an update, or plan your next celebration..."
                    rows={3}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                    <span>Photo</span>
                    <span>Video</span>
                    <span>Article</span>
                  </div>
                  <button className="pill-button bg-brand-ink text-white hover:bg-brand-accent text-xs">
                    Post
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-display text-brand-ink">Liked Venues</h2>
                <button className="text-xs font-bold uppercase tracking-widest text-brand-accent hover:text-brand-ink transition-colors">
                  View All
                </button>
              </div>

              {likesLoading && (
                <p className="text-sm text-gray-500">Loading your liked venues...</p>
              )}

              {!likesLoading && likedVenues.length === 0 && (
                <p className="text-sm text-gray-500">No liked venues yet.</p>
              )}

              {!likesLoading && likedVenues.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {likedVenues.map((venue) => (
                    <div
                      key={venue.id}
                      className="rounded-2xl border border-gray-100 p-5 hover:border-brand-accent transition-colors"
                    >
                      <p className="text-lg font-semibold text-brand-ink">{venue.name}</p>
                      <p className="text-sm text-gray-500 mb-3">
                        {venue.address}, {venue.city}
                      </p>
                      <div className="text-sm text-gray-600">
                        <span className="font-semibold">INR {(venue.base_price || venue.basePrice || 0).toLocaleString("en-IN")}</span>
                        <span className="text-gray-400"> / night</span>
                      </div>
                      <button
                        className="mt-4 text-xs font-bold uppercase tracking-widest text-brand-accent hover:text-brand-ink transition-colors"
                        onClick={() => navigate(`/venue/${venue.id}`)}
                      >
                        View Venue
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
