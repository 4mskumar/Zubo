import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { io } from "socket.io-client"; // ✅ Import fixed

const backendUrl = "https://zubo-backend.onrender.com";
axios.defaults.baseURL = backendUrl; // ✅ Still valid, since you're using global axios

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authUser, setAuthUser] = useState(null);
  const [onlineUser, setOnlineUser] = useState([]);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ Loading state

  const checkAuth = async () => {
    try {
      const { data } = await axios.post("/api/auth/check");
      if (data.success) {
        setAuthUser(data.user);
        connectSocket(data.user);
      }
    } catch (error) {
      setAuthUser(null); // ✅ Clear user if auth fails
    } finally {
      setLoading(false); // ✅ Mark done checking
    }
  };

  const connectSocket = (userData) => {
    if (!userData || socket?.connected) return;

    const newSocket = io(backendUrl, {
      query: {
        userId: userData._id,
      },
    });

    newSocket.connect();
    setSocket(newSocket);

    newSocket.on("getOnlineUsers", (userIds) => {
      setOnlineUser(userIds);
    });
  };

  const login = async (state, creds) => {
    try {
      const { data } = await axios.post(`/api/auth/${state}`, creds);
      if (data.success) {
        setAuthUser(data.user); // ✅ Set user before socket
        connectSocket(data.user);
        axios.defaults.headers.common["token"] = data.token;
        localStorage.setItem("token", data.token);
        setToken(data.token);
        toast(data.message);
      }
    } catch (error) {
      toast(error?.response?.data?.message || "Login failed"); // ✅ Proper error handling
    }
  };

  const logout = async () => {
    localStorage.removeItem("token");
    setToken(null);
    setAuthUser(null);
    setOnlineUser([]);
    axios.defaults.headers.common["token"] = null;
    toast("Logged out successfully");
    if (socket) socket.disconnect(); // ✅ Safe disconnect
  };

  const handelUserUpdates = async (body) => {
    try {
      const { data } = await axios.put("/api/auth/update", body);
      if (data.success) {
        setAuthUser(data.user);
        toast("Profile updated successfully");
      }
    } catch (error) {
      toast(error?.response?.data?.message || "Update failed");
    }
  };

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["token"] = token;
    }
    checkAuth(); // ✅ Initial auth check
  }, []);

  const value = {
    axios,
    authUser,
    onlineUsers: onlineUser,
    socket,
    handelUserUpdates,
    login,
    logout,
    loading, // ✅ Shared loading state
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

