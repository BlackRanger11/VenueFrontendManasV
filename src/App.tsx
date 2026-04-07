import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./ui/home/Home";
import Explore from "./ui/Explore";
import VenueDetail from "./ui/VenueDetail";
import VenueGallery from "./ui/VenueGallery";
import About from "./ui/About";
import Login from "./ui/Login";
import Signup from "./ui/Signup";
import Profile from "./ui/Profile";
import ListVenue from "./ui/ListVenue";
import AdminVenueRequests from "./ui/AdminVenueRequests";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/about" element={<About />} />
        <Route path="/venue/:id" element={<VenueDetail />} />
        <Route path="/venue/:id/gallery" element={<VenueGallery />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/list-venue" element={<ListVenue />} />
        <Route path="/admin/venue-requests" element={<AdminVenueRequests />} />
      </Routes>
    </Router>
  );
}
