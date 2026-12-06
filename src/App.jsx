import { Route, Routes, useLocation } from "react-router";
import Footer from "./components/common/Footer";
import Navbar from "./components/common/Navbar";
import NotFoundPage from "./page/NotFoundPage";
import { House } from "lucide-react";
import Home from "./page/HomePage";
import { useEffect } from "react";
import EventDetailsPage from "./page/EventDetailsPage";
import { Toaster, toast } from "sonner";
import FavoritesPage from "./page/FavoritesPage";
import ExplorePage from "./page/ExplorePage";
import ProfilePage from "./page/ProfilePage";
import DashboardPage from "./page/Dashboard";
import MyRegistrationsPage from "./page/MyRegistrationsPage";
import CreateEventPage from "./page/CreateEventPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
}

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100]">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/:slug" element={<EventDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/my-registration" element={<MyRegistrationsPage />} />
          <Route path="/create-event" element={<CreateEventPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
      <Toaster
        richColors
        toastOptions={{
          style: {
            borderRadius: "1rem",
            border: "1px solid #EBE8DF",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: "13px",
          },
        }}
      />
    </div>
  );
}

export default App;
