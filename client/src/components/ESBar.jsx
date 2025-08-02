import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import assets from "../assets/assets";
import { ChatContext } from "../context/ChatContext";

const ESBar = () => {
  const { logout, authUser, onlineUsers } = useContext(AuthContext);
  const { selectedUser, messages } = useContext(ChatContext);
  const [msgImg, setMsgImg] = useState([]);

  useEffect(() => {
    setMsgImg(messages.filter((msg) => msg.image).map((msg) => msg.image));
  }, [messages]);

  return (
    selectedUser && (
      <div className="w-full h-full relative overflow-y-auto bg-zinc-900 custom-scrollbar">
        {/* Background Image - z-index 0 */}
        <img
          src="/images/bg.jpg"
          className="absolute top-0 left-0 w-full h-full object-cover opacity-80 z-0 pointer-events-none"
          />

        {/* Content Wrapper - z-index 10 */}
        <div className="relative z-10">
          <div className="flex border-b border-zinc-600 py-10 flex-col justify-center items-center">
            <img
              src={selectedUser?.profilePic || assets.avatar_icon}
              className="w-32 h-32 object-cover rounded-full"
            />
            <h3 className="text-zinc-200 font-semibold tracking-tight text-xl mt-1 flex items-center gap-2">
            {onlineUsers?.includes(selectedUser._id) && (
                <span className="bg-green-500 ml-3 w-2 h-2  rounded-full"></span>
              )}
              {selectedUser?.fullName}
            </h3>
            <p className="text-md text-zinc-400 font-light mt-3 text-center">
              {selectedUser?.bio}
            </p>
          </div>

          <div className="px-4 pb-4">
            <h3 className="font-semibold mt-4 text-zinc-300">Media</h3>
            <div className="grid grid-cols-3 gap-2 mt-2 max-h-[300px] overflow-y-auto custom-scrollbar">
              {msgImg.map((img, ind) => (
                <img
                  key={ind}
                  src={img}
                  onClick={() => window.open(img, "_blank")}
                  className="w-full h-24 object-cover rounded-md cursor-pointer"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  );
};


export default ESBar;
