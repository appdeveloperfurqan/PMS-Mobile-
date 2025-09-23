import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useSelector } from "react-redux";
import socketService from "@/services/socket.service";

interface SocketContextType {
  isConnected: boolean;
  connect: (token: string) => void;
  disconnect: () => void;
  getSocket: () => any;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return context;
};

interface SocketProviderProps {
  children: ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const token = useSelector((state: any) => state.auth?.token);

  const connect = (token: string) => {
    try {
      const socket = socketService.connect(token); 
      if (socket) {
        socket.on("connect", () => {
          setIsConnected(true);
          console.log("🌐 Socket connected via provider");
        });

        socket.on("disconnect", () => {
          setIsConnected(false);
          console.warn("⚠️ Socket disconnected via provider");
        });

        socket.on("connect_error", (err) => {
          setIsConnected(false);
          console.error("❌ Socket connection error via provider:", err);
        });

        socket.on("error", (payload: any) => {
          console.error("❌ Socket error:", payload?.message || payload);
        });
      }
    } catch (error) {
      console.error("❌ Failed to connect socket:", error);
    }
  };

  const disconnect = () => {
    socketService.disconnect();
    setIsConnected(false);
  };

  const getSocket = () => socketService.getSocket();

  // Reconnect whenever token changes
  useEffect(() => {
    if (token && token !== "undefined" && token !== "null" && token.trim() !== "") {
      connect(token);
    } else {
      disconnect();
    }

    return () => {
      disconnect();
    };
  }, [token]);

  const value: SocketContextType = {
    isConnected,
    connect,
    disconnect,
    getSocket,
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};
