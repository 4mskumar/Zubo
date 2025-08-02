import React, { useContext, useState } from "react";

import SBar from "../components/SBar";
import ChatCompo from "../components/ChatCompo";
import ESBar from "../components/ESBar";
import { ChatContext } from "../context/ChatContext";

const Home = () => {
  const { selectedUser } = useContext(ChatContext);

  return (
    <div className="hidden md:grid h-screen overflow-hidden text-white grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr] p-0">
      <SBar />
      <ChatCompo />
      <ESBar />
    </div>
  );
};

export default Home;
