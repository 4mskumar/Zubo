import ChatCompo from "../components/ChatCompo";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const ChatPage = () => {
  const navigate = useNavigate();

  return (
    <div className="md:hidden h-screen text-white bg-zinc-800 p-3">
      <div className="flex items-center gap-3 mb-2">
        <ChevronLeft
          className="cursor-pointer"
          onClick={() => navigate("/sidebar")}
        />
        <p className="text-lg font-semibold">Chat</p>
      </div>
      <ChatCompo />
    </div>
  );
};

export default ChatPage;
