import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Toster from "./components/ui/sonner";
import { Toaster } from "sonner";
import { ChatProvider } from "./context/ChatContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ChatProvider>
        <BrowserRouter>
          <Toaster />
          <App />
        </BrowserRouter>
      </ChatProvider>
    </AuthProvider>
  </StrictMode>
);
