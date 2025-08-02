import React, { useContext, useState } from "react";
import assets from "../assets/assets";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Loader } from "lucide-react";

const ProfilePage = () => {
  const { authUser, handelUserUpdates } =
    useContext(AuthContext);
  const [loading, setLoading] = useState(false)
  const [selectedImg, setSelectedImg] = useState(null);
  const [bio, setBio] = useState(authUser?.bio || "");
  const [name, setName] = useState(authUser?.fullName || "");
  const navigate = useNavigate();

  const handeSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    setTimeout(async () => {
      if (!selectedImg) {
        await handelUserUpdates({ fullName: name, bio });
        setLoading(false);
        navigate("/home");
        return;
      }
    }, 700);
      

    const reader = new FileReader();
    reader.readAsDataURL(selectedImg);
    setTimeout(async() => {
      
      reader.onload = async () => {
        const base64img = reader.result;
        await handelUserUpdates({ profilePic: base64img, fullName: name, bio });
        setLoading(false);
        navigate("/home");
      };
    }, 700);
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4 py-10 bg-zinc-900">
      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-5xl bg-zinc-950/50 p-6 rounded-md">
        {/* Profile Form */}
        <form className="flex flex-col gap-5 flex-1 bg-zinc-800/40 p-5 rounded-md">
          <h3 className="text-2xl font-semibold tracking-tighter text-white">
            Profile Overview
          </h3>

          <label htmlFor="icon" className="text-white flex items-center gap-3">
            <input
              onChange={(e) => setSelectedImg(e.target.files[0])}
              type="file"
              accept=".png, .jpg, .jpeg"
              id="icon"
              hidden
            />
            <img
              className="w-14 h-14 rounded-full object-cover"
              src={
                selectedImg
                  ? URL.createObjectURL(selectedImg)
                  : assets.avatar_icon
              }
              alt=""
            />
            Upload your image
          </label>

          <Input
            placeholder="Your full name"
            className="text-white border-zinc-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Textarea
            placeholder="Bio"
            className="text-white border-zinc-500"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />

          <Button
            onClick={handeSubmit}
            className="bg-orange-400 hover:bg-orange-500 text-white font-semibold tracking-tight flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </form>

        {/* Profile Picture */}
        <div className="w-full max-w-xs mx-auto aspect-square overflow-hidden rounded-full border border-zinc-700 shadow-lg">
          <img
            src={authUser?.profilePic || assets.logo_icon}
            className="w-full h-full object-cover"
            alt="Profile"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
