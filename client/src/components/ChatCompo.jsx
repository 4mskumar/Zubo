import React, { useContext, useEffect, useRef, useState } from "react";
import assets, { messagesDummyData } from "../assets/assets";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { Info, Send } from "lucide-react";
import { Images } from "lucide-react";
import { CircleX } from "lucide-react";
import { formatTime } from "../utils";
import { Input } from "./ui/input";
import { ChatContext } from "../context/ChatContext";
import { AuthContext } from "../context/AuthContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const ChatCompo = ({}) => {
  const scrollEnd = useRef();

  const { selectedUser, setSelectedUser, messages, sendMessages, getMessages } =
    useContext(ChatContext);

  const { onlineUsers, authUser, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const [input, setinput] = useState("");

  const handleSendMsg = async (e) => {
    e.preventDefault();
    if (input.trim() == "") return null;
    await sendMessages({ text: input.trim() });
    setinput("");
  };

  const sendImage = async (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      toast("select image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = async () => {
      await sendMessages({ image: reader.result });
      e.target.value = "";
    };

    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (scrollEnd.current && messages) {
      scrollEnd.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
    // console.log(selectedUsers);
  }, [messages]);
  useEffect(() => {
    if (selectedUser) {
      getMessages(selectedUser._id);
    }
    // console.log(selectedUsers);
  }, [selectedUser]);

  // console.log(messages);

  return (
    <div className="lg:p-4 lg:border-x-[2px] border-zinc-700">
      {selectedUser ? (
        <>
          <div className="flex  justify-between border-zinc-700 border-b-[1px]  pb-2 items-center">
            <div className="flex relative items-center">
              <img
                src={selectedUser.profilePic || assets.avatar_icon}
                className="w-10 h-10 object-cover rounded-full"
              />
              <p
                onClick={() => window.innerWidth < 768 && navigate("/media")}
                className="text-white ml-2 tracking-tight text-lg font-semibold cursor-pointer"
              >
                {selectedUser.fullName}
              </p>
              {onlineUsers?.includes(selectedUser._id) && (
                <span className="bg-green-500 ml-3 w-2 h-2  rounded-full"></span>
              )}
            </div>
            <div className="flex gap-2">
              <Popover>
                <PopoverTrigger>
                  <Info className="hover:text-zinc-400 cursor-pointer transition-all duration-200" />
                </PopoverTrigger>
                <PopoverContent className="w-fit border-zinc-700 overflow-hidden rounded-md flex flex-col gap-0 p-0">
                  <Button className="rounded-none cursor-pointer hover:bg-zinc-800 hover:text-white" variant={'secondary'} onClick={logout}>Logout</Button>
                  <Button className="rounded-none cursor-pointer hover:bg-zinc-800 hover:text-white" variant={'secondary'} >
                    <a href="profile">
                    Profile
                    </a>
                    </Button>
                </PopoverContent>
              </Popover>
              <i>
                <CircleX
                  onClick={() => setSelectedUser(null)}
                  className="hover:text-zinc-400 cursor-pointer transition-all duration-200"
                />
              </i>
            </div>
          </div>

          {/* chat */}
          <div className="flex flex-col flex-1 overflow-y-auto h-[83vh] px-3 py-4 custom-scrollbar">
            {(messages || []).map((msg, ind) => {
              const isSender = msg.senderId === authUser._id;

              return (
                <div
                  key={ind}
                  className={`flex items-end gap-2 mb-6 ${
                    isSender ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isSender && (
                    <img
                      src={selectedUser?.profilePic || assets.avatar_icon}
                      className="w-7 h-7 object-cover rounded-full"
                      alt="Receiver"
                    />
                  )}

                  {msg.image ? (
                    <img
                      src={msg.image}
                      className="max-w-[220px] rounded-lg"
                      alt="Sent"
                    />
                  ) : (
                    <div
                      className={`p-3 max-w-[60%] break-words text-white text-sm font-light rounded-xl ${
                        isSender
                          ? "bg-purple-500 rounded-br-none"
                          : "bg-zinc-800/50 rounded-bl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                  )}

                  {isSender && (
                    <img
                      src={authUser?.profilePic || assets.avatar_icon}
                      className="w-7 h-7 rounded-full"
                      alt="Sender"
                    />
                  )}
                </div>
              );
            })}

            <div ref={scrollEnd}></div>
          </div>

          {/* input */}
          <div className="flex sm:-mt-3 lg:mt-10 gap-2 w-full items-center flex-wrap md:flex-nowrap px-2">
            <div className="flex items-center gap-2 w-full md:w-auto flex-1">
              {/* Message Input */}
              <Input
                placeholder="Send a message"
                value={input}
                onChange={(e) => setinput(e.target.value)}
                onKeyDown={(e) => (e.key === "Enter" ? handleSendMsg(e) : null)}
                className="text-white h-12 flex-1 min-w-0"
              />

              {/* Hidden File Input */}
              <Input type="file" onChange={sendImage} hidden id="image" />

              {/* Upload Icon */}
              <label htmlFor="image" className="cursor-pointer">
                <Images className="text-2xl text-zinc-400 hover:text-zinc-300" />
              </label>
            </div>

            {/* Send Icon */}
            <Send
              size={36}
              onClick={handleSendMsg}
              className="bg-gradient-to-tr from-purple-500 to-purple-400 p-2 cursor-pointer rounded-full text-white"
            />
          </div>
        </>
      ) : (
        <p>Nothing here</p>
      )}
    </div>
  );
};

export default ChatCompo;
