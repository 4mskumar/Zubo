import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { AuthContext } from "./AuthContext";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null); // ✅ FIXED
  const [unseenMessages, setUnseenMessages] = useState({}); // ✅ should be object not array

  const { socket, axios } = useContext(AuthContext);

  const getUser = async () => {
    try {
      const { data } = await axios.get("/api/messages/users");
      if (data.success) {
        setUsers(data.users);
        setUnseenMessages(data.unseenMessages || {});
      }
      // toast(data.message);
    } catch (error) {
      toast(error.message + " 404");
    }
  };

  const getMessages = async (id) => {
    try {
      const { data } = await axios.get(`/api/messages/${id}`);
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (error) {
      toast(error.message);
    }
  };

  const sendMessages = async (msgData) => {
    if (!selectedUser?._id) return;
    try {
      const { data } = await axios.post(
        `/api/messages/send/${selectedUser._id}`,
        msgData
      );
      if (data.success) {
        setMessages((prev) => [...prev, data.msg]);
      } else {
        toast(data.message);
      }
    } catch (error) {
      toast(error.message);
    }
  };

  const subscribeToMsg = () => {
    if (!socket) return;

    socket.on("newMessage", (newMessage) => {
      if (selectedUser && newMessage.senderId === selectedUser._id) {
        newMessage.seen = true;
        setMessages((prev) => [...prev, newMessage]);
        axios.put(`/api/messages/mark/${newMessage._id}`);
      } else {
        setUnseenMessages((prevUnMsg) => ({
          ...prevUnMsg,
          [newMessage.senderId]: prevUnMsg[newMessage.senderId]
            ? prevUnMsg[newMessage.senderId] + 1
            : 1,
        }));
      }
    });
  };

  const unsubscribeToMsg = () => {
    if (socket) socket.off("newMessage");
  };

  useEffect(() => {
    subscribeToMsg();
    return () => unsubscribeToMsg();
  }, [socket, selectedUser]);

  const value = {
    messages,
    users,
    selectedUser,
    getUser,
    getMessages,
    sendMessages,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
