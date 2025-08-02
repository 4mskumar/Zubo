import React, { useContext, useEffect, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import { AuthContext } from "./context/AuthContext";
import SBar from "./components/SBar";
import ChatPage from "./pages/ChatPage";
import SidebarPage from "./pages/SidebarPage";
import MediaPage from "./pages/MediaPage";
import LandingPage from "./pages/LandingPage";

const App = () => {
  const { authUser, loading } = useContext(AuthContext);
  const [showLandingPage, setShowLandingPage] = useState(true);

  const navigate = useNavigate();
  const location = useLocation(); // ✅ YOU MISSED THIS

  useEffect(() => {
    if (window.innerWidth < 768 && location.pathname === "/home" && authUser) {
      navigate("/sidebar");
    }
  }, [location.pathname, navigate]);

  if (loading) {
    return <div className="text-white text-center mt-20">Checking auth...</div>;
  }

  return (
    <div className="w-full h-screen bg-zinc-900">
      <Routes>
        <Route
          path="/"
          element={
            showLandingPage ? (
              <LandingPage />
            ) : !authUser ? (
              <LoginPage />
            ) : (
              <Navigate to="/home" />
            )
          }
        />

        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/home" />}
        />

        <Route
          path="/home"
          element={authUser ? <Home /> : <Navigate to="/login" />}
        />

        <Route path="/sidebar" element={<SidebarPage />} />
        <Route path="/media" element={<MediaPage />} />
        <Route path="/chat" element={<ChatPage />} />

        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
};

export default App;
