import React, { useContext, useEffect, useState } from "react";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { EllipsisVertical } from "lucide-react";
import assets, { userDummyData } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { ChatContext } from "../context/ChatContext";
import { AuthContext } from "../context/AuthContext";

const SBar = () => {
  const {
    selectedUser,
    setSelectedUser,
    getUser,
    users,
    unseenMessages,
    setUnseenMessages,
  } = useContext(ChatContext);
  const { onlineUsers, logout, authUser } = useContext(AuthContext);
  const [input, setInput] = useState("");
  // console.log(selectedUser);

  const navigate = useNavigate()
  
  

  // console.log(selectedUser);

  const filteredUser = input
    ? users.filter((user) =>
        user.fullName.toLowerCase().includes(input.toLowerCase())
      )
    : users;

  useEffect(() => {
    getUser();
  }, [onlineUsers]);
  return (
    <div className="w-full h-full overflow-y-auto bg-zinc-800 custom-scrollbar">

      <div className="flex p-3 justify-between items-center">
        <Input
          className="rounded-full h-10 text-white border-none"
          placeholder="Search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Popover className="flex flex-col items-end">
          <PopoverTrigger>
            <EllipsisVertical className="text-white font-semibold cursor-pointer" />
          </PopoverTrigger>
          <PopoverContent className="w-fit p-0 overflow-hidden mt-5 mr-16">
            <div className="flex cursor-pointer px-3 py-1 duration-200 hover:bg-zinc-300 flex-col gap-2 items-center">
              <a className=" tracking-tight font-semibold">
                <Link to="/profile">Profile</Link>
              </a>
              {/* <a className="hover:bg-zinc-300 tracking-tight font-semibold">Logout</a> */}
            </div>
            <div className="flex cursor-pointer px-3 py-1 duration-200 hover:bg-zinc-300 flex-col gap-2 items-center">
              {/* <a className="hover:bg-zinc-300 tracking-tight font-semibold">Profile</a> */}
              <a className=" tracking-tight font-semibold" onClick={logout}>
                Logout
              </a>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <div className="flex mt-5 flex-col gap-1">
        {filteredUser.map((val, ind) =>{

          // console.log("Checking user:", val._id);
          // console.log("Online users:", onlineUsers);
        
        return (
          
          <div
            key={ind}
            onClick={() => {
              setSelectedUser(val); 
              setUnseenMessages(prev => ({ ...prev, [val._id]: 0 }));
              if (window.innerWidth < 768 && authUser) {
                navigate("/chat");
              }
            }}
            style={{
              backgroundColor: `${
                selectedUser?._id == val._id && "bg-zinc-900/40"
              } `,
            }}
            className="flex cursor-pointer p-3 border-b-[1px] border-zinc-700 hover:bg-zinc-900/40 px-2  duration-300 transition-all py-3 justify-between items-center"
          >
            <div className="flex  gap-2">
              <div className="w-12 h-12">
                <img
                  className="w-full h-full object-cover rounded-full"
                  src={val.profilePic || assets.avatar_icon}
                  alt={val.fullName}
                />
              </div>
              <div>
                <p className="tracking-tight text-white font-semibold text-md">
                  {val.fullName}
                </p>
                <p
                  className={`text-sm ${
                    onlineUsers?.includes(val._id)
                      ? "text-orange-400"
                      : "text-zinc-400"
                  }`}
                >
                  {onlineUsers?.includes(val._id) ? "Online" : "Offline"}
                </p>
              </div>
            </div>
            <div>
              {unseenMessages[val._id] > 0 && (
                <span
                className={`w-5 h-5 rounded-full ${
                  unseenMessages[val._id] > 0
                  ? " bg-orange-500 text-white font-medium  flex items-center justify-center text-sm"
                  : ""
                  }`}
                  >
                  {unseenMessages[val._id]}
                </span>
              )}
            </div>
          </div>
        )})}
      </div>
      </div>
  );
};

export default SBar;
