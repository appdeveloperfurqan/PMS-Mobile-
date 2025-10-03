import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { io, Socket } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "@/store/store";
import { SOCKET_URL } from "@/utilities/var";
import { store } from "@/store/store";
import {
  addMessage,
  addReaction,
  deliverMessage,
  readMessage,
  removeReaction,
  setTyping,
  updateReadMessageUserSettings,
} from "@/store/messagesSlice";
import { TypingStatus, UserStatus, ChatItem } from "@/types/types";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { chatApi } from "@/services/apis/chatSlice";

interface SocketContextType {
  isConnected: boolean;
  getSocket: () => Socket | null;
  sendMessage: (
    chatId: string,
    content: string,
    options?: {
      messageType?: string;
      contentType?: string;
      replyTo?: string;
      attachments?: any[];
    },
    sId?: string
  ) => void;
  reactionOnMessage: (messageId: string, emoji: string) => void;
  removeReactionOnMessage: (messageId: string, emoji: string) => void;
  editMessage?: (messageId: string, newContent: string) => void;
  deleteMessage: (messageId: string) => void;
  forwardMessage: (messageId: string, targetChatId: string, sId?: string) => void;
  markMessageAsRead: (messageId: string) => void;
  markChatAsRead: (data: { chatId: string; userId: string }) => void;
  startTyping: (chatId: string) => void;
  stopTyping: (chatId: string) => void;
  joinChat: (chatId: string) => void;
  leaveChat: (chatId: string) => void;
  pinChat: (chatId: string, pin: boolean) => void;

}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const useSocket = () => {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error("useSocket must be used within a SocketProvider");
  return ctx;
};

interface SocketProviderProps {
  children: ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const token = useSelector((state: any) => state.auth?.token);
  const userInfo = useSelector((state: any) => state.auth?.userInfo);
  const dispatch = useDispatch<AppDispatch>()
  // Setup socket
  useEffect(() => {
    if (!token || token === "undefined" || token === "null") return;

    const newSocket = io(SOCKET_URL, {
      auth: { token },
      transports: ["websocket"],
      reconnectionAttempts: 5,
      timeout: 15000,
    });

    setSocket(newSocket);

    newSocket.on("connect", () => {
      setIsConnected(true);
      console.log("🌐 Socket connected");
    });

    newSocket.on("disconnect", () => {
      setIsConnected(false);
      console.warn("⚠️ Socket disconnected");
    });

    newSocket.on("connect_error", (err) => {
      setIsConnected(false);
      console.error("❌ Socket connection error:", err);
    });

    // ========== EVENTS ==========

    newSocket.on("receive-message", (data: any) => {
      console.log("📩 Received:", data);
      const latestMessge = {

      }
      store.dispatch(addMessage({ message: data.message }));

      const state = store.getState();
      if (state.chat.activeChatId === data.chatId) {
        newSocket.emit("mark-message-read", { messageId: data.message._id });
      }
    });
    newSocket.on("chat:created", (data: any) => {
      console.log(":rubbish_bin: chat created:", data?.chat);
      console.log('data?.chat:', data?.chat);
      // TODO: dispatch deleteMessage action
      dispatch(
        chatApi.util.updateQueryData('getChatLists', { page: 1, limit: 10 }, (draft) => {
          if (Array.isArray(draft?.data)) {
            const exists = draft.data.find((item: ChatItem) => item._id ===  data?.chat._id)
            if (!exists && data?.chat) {
              draft.data.unshift(data?.chat)
            }
          }
        })
      )
    });
    newSocket.on("message-delivered", (data: any) => {
      console.log("📬 Delivered:", data);
      store.dispatch(deliverMessage(data));

    });

    newSocket.on("reaction", (data: any) => {
      store.dispatch(addReaction({
        messageId: data?.messageId,
        reactionsCount: data?.reactionsCount,
        reactions: data?.reactions,
      }));
    });

    // Reaction removed
    newSocket.on("remove-reaction-response", (data: any) => {
      store.dispatch(removeReaction({
        messageId: data?.messageId,
        reactionsCount: data?.reactionsCount,
        reactions: data?.reactions,
      }));
    });

    newSocket.on("chat-read-confirmed", (data: any) => {
      console.log("✅ Read confirmed:", data);
      store.dispatch(updateReadMessageUserSettings(data));
    });

    newSocket.on("message-read", (data: any) => {
      console.log("👀 Message read:", data);
      store.dispatch(readMessage(data));
    });

    newSocket.on("message-edited", (data: any) => {
      console.log("✏️ Message edited:", data);
      // TODO: dispatch editMessage action
    });

    newSocket.on("message-deleted", (data: any) => {
      console.log("🗑️ Message deleted:", data);
      // TODO: dispatch deleteMessage action
    });

    newSocket.on("user-typing", (data: TypingStatus) => {
      if (userInfo?.id === data.userId) return
      store.dispatch(setTyping(data));
      console.log("⌨️ userInfo?._id === data.userId:", userInfo, data.userId, userInfo?._id === data.userId);
    });

    newSocket.on("user-joined", (data: UserStatus) => {
      console.log("👤 Joined:", data);
    });

    newSocket.on("user-left", (data: UserStatus) => {
      console.log("🚪 Left:", data);
    });

    newSocket.on("message-forwarded", (data: any) => {
      console.log("📤 Message forwarded:", data);
    });

    newSocket.on("chat-updated", (data: any) => {
      console.log("🔄 Chat updated:", data);
    });

    newSocket.on("pin-updated", (data: any) => {
      console.log("📌 Pin updated:", data);
    });

    newSocket.on("error", (payload: any) => {
      console.error("❌ Socket error:", payload?.message || payload);
      if (payload?.message == 'Pin limit reached (max 3)') {
        showToast(payload?.message, 'Error', toastTypes.error)
      }
    });

    return () => {
      newSocket.disconnect();
      setIsConnected(false);
      setSocket(null);
    };
  }, [token]);

  // ========== EMITTERS ==========
  const sendMessage = (
    chatId: string,
    content: string,
    options: { messageType?: string; contentType?: string; replyTo?: string; attachments?: any[]; } = {},
    sId?: string
  ) => {
    socket?.emit("send-message", {
      chatId,
      content,
      messageType: options.messageType || "text",
      contentType: options.contentType || "text",
      replyTo: options.replyTo,
      attachments: options.attachments,
      sId,
    });
  };

  const reactionOnMessage = (messageId: string, emoji: string) => {
    socket?.emit("add-reaction", { messageId, emoji });
  };

  const removeReactionOnMessage = (messageId: string, emoji: string) => {
    socket?.emit("remove-reaction", { messageId, emoji });
  };

  const deleteMessage = (messageId: string) => {
    socket?.emit("delete-message", { messageId });
  };

  const forwardMessage = (messageId: string, targetChatId: string, sId?: string) => {
    socket?.emit("forward-message", { targetChatId, messageId, sId });
  }

  const markMessageAsRead = (messageId: string) => {
    socket?.emit("mark-message-read", { messageId });
  };

  const markChatAsRead = (data: { chatId: string; userId: string }) => {
    socket?.emit("mark-chat-read", data);
  };

  const startTyping = (chatId: string) => {
    socket?.emit("typing-start", { chatId });
  };

  const stopTyping = (chatId: string) => {
    socket?.emit("typing-stop", { chatId });
  };

  const joinChat = (chatId: string) => {
    socket?.emit("join-chat", { chatId });
  };

  const leaveChat = (chatId: string) => {
    socket?.emit("leave-chat", { chatId });
  };

  const pinChat = (chatId: string, pin: boolean) => {
    socket?.emit("pin-chat", { chatId, pin });
  };

  // Expose getSocket
  const getSocket = () => socket;

  return (
    <SocketContext.Provider
      value={{
        isConnected,
        getSocket,
        sendMessage,
        reactionOnMessage,
        removeReactionOnMessage,
        // editMessage,
        deleteMessage,
        forwardMessage,
        markMessageAsRead,
        markChatAsRead,
        startTyping,
        stopTyping,
        joinChat,
        leaveChat,
        pinChat,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};
