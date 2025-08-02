import ESBar from "../components/ESBar";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const MediaPage = () => {
  const navigate = useNavigate();

  return (
    <div className="md:hidden h-screen text-white bg-zinc-900 p-3">
      <div className="flex items-center gap-3 mb-2">
        <ChevronLeft
          className="cursor-pointer"
          onClick={() => navigate("/chat")}
        />
        <p className="text-lg font-semibold">Profile Info</p>
      </div>
      <ESBar />
    </div>
  );
};

export default MediaPage;
