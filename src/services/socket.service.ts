// import { io, Socket } from "socket.io-client";
// import { ChatMessage, TypingStatus, UserStatus } from "@/navigation/types";
// import { SOCKET_URL } from "@/utilities/var";
// import { addMessage, deliverMessage, readMessage, updateReadMessageUserSettings, } from "@/store/messagesSlice";
// import { store } from "@/store/store";

// class SocketService {
//   private socket: Socket | null = null;
//   private isConnected: boolean = false;

//   connect(token: string) {
//     try {
//       if (!token || token.trim() === "" || token === "undefined" || token === "null") {
//         console.error("❌ Invalid token provided for socket connection");
//         return null;
//       }

//       this.socket = io(SOCKET_URL, {
//         auth: { token },
//         transports: ["websocket"],
//         reconnectionAttempts: 5,
//         timeout: 15000,
//       });

//       this.socket.on("connect", () => {

//         console.log("✅ Socket connected");
//         this.isConnected = true;
//       });

//       this.socket.on("disconnect", () => {
//         console.warn("⚠️ Socket disconnected");
//         this.isConnected = false;
//       });

//       this.socket.on("connect_error", (error) => {
//         console.error("❌ Socket connection error:", error);
//         this.isConnected = false;
//       });

//       return this.socket;
//     } catch (error) {
//       console.error("❌ Failed to initialize Socket.IO:", error);
//       return null;
//     }
//   }

//   getSocket() {
//     return this.socket;
//   }

//   isSocketConnected() {
//     return this.isConnected;
//   }

//   disconnect() {
//     if (this.socket) {
//       this.socket.disconnect();
//       this.socket = null;
//       this.isConnected = false;
//       console.log("🔌 Socket disconnected manually");
//     }
//   }

//   joinChat(chatId: string) {
//     this.socket?.emit("join-chat", { chatId });
//   }

//   leaveChat(chatId: string) {
//     this.socket?.emit("leave-chat", { chatId });
//   }

//   sendMessage(
//     chatId: string,
//     content: string,
//     options: {
//       messageType?: string;
//       contentType?: string;
//       replyTo?: string;
//       attachments?: any[];
//     } = {},
//     sId: string,
//   ) {
//     if (!this.socket || !this.isConnected) {
//       console.error("❌ Cannot send message: Socket not connected");
//       return;
//     }

//     const messageData = {
//       chatId,
//       content,
//       messageType: options.messageType || "text",
//       contentType: options.contentType || "text",
//       replyTo: options.replyTo,
//       attachments: options.attachments,
//       sId
//     };
//     // console.log("messageData tp send :::", messageData)
  
//     this.socket.emit("send-message", messageData);
//   }

//   reactionOnMessage(messageId: string, emoji: string) {
//     this.socket?.emit("add-reaction", { messageId, emoji });
//   }

  // onReactionAdded(callback: (data: { messageId: string; emoji: string; }) => void) {
  //   this.socket?.on("reaction", (data) => {
  //     // console.log("reaction received from server:", data);
  //     callback(data)
  //   })
  // }

  // removeReactionOnMessage(messageId: string, emoji: string) {
  //   this.socket?.emit("remove-reaction", { messageId, emoji });
  // }

  // onReactionRemoved(callback: (data: { messageId: string; emoji: string; }) => void) {
  //   this.socket?.on("remove-reaction-response", (data) => {
  //     console.log("reaction removed from server:", data);
  //     callback(data)
  //   })
  // }

  // editMessage(messageId: string, newContent: string) {
  //   this.socket?.emit("edit-message", { messageId, newContent });
  // }

//   deleteMessage(messageId: string) {
//     this.socket?.emit("delete-message", { messageId });
//   }

//   forwardMessage(messageId: string, targetChatId: string) {
//     this.socket?.emit("forward-message", { messageId, targetChatId });
//   }

  // markMessageAsRead(messageId: string) {
  //   console.log("message id========116 socket`", messageId)
  //   this.socket?.emit("mark-message-read", { messageId });
  // }
  // markChatAsRead(data: { chatId: string; userId: any }) {
  //   this.socket?.emit("mark-chat-read", data);
  // }

//   startTyping(chatId: string) {
//     this.socket?.emit("typing-start", { chatId });
//   }

//   stopTyping(chatId: string) {
//     this.socket?.emit("typing-stop", { chatId });
//   }

//   onMessageReceived(callback: (data: { message: ChatMessage; chatId: string; sender: any }) => void) {
//     this.socket?.on("receive-message", (data: any) => {
//       console.log("Received message:", data);
//       store.dispatch(addMessage({ chatId: data.chatId, message: data.message }));
//       const state = store.getState();
//     const activeChatId = state.chat.activeChatId;
//     if (activeChatId === data.chatId ) {
//       // alert("Message received");
//       this.markMessageAsRead(data.message?._id);
//     }
//     });
//   }
//   onMessageDelivered(callback: (data: { message: ChatMessage; chatId: string; sender: any }) => void) {
//     this.socket?.on("message-delivered", (data: any) => {
//       console.log("message-delivered", data);
//       store.dispatch(deliverMessage({ data }));
//     });
//   }

//   onChatReadConfirmed(callback: (data: { message: ChatMessage; chatId: string; sender: any }) => void) {
//     this.socket?.on("chat-read-confirmed", (data: any) => {
//       console.log("read-confirmed", data);
//       // this.markMessageAsRead(data.messageId);
//       store.dispatch(updateReadMessageUserSettings(data ));
//   })}
 
//   onMessageEdited(callback: (data: { messageId: string; newContent: string; editedAt: Date; chatId: string }) => void) {
//     this.socket?.on("message-edited", callback);
//   }

//   onMessageDeleted(callback: (data: { messageId: string; chatId: string }) => void) {
//     this.socket?.on("message-deleted", callback);
//   }

//   onMessageRead(callback: (data: { messageId: string; userId: string; chatId: string }) => void) {
   
//     this.socket?.on("message-read", (data: any) => {
//       console.log("message-read", data);
//       store.dispatch(readMessage({ data }));
//     });
     
//   }

//   onUserTyping(callback: (data: TypingStatus) => void) {
//     this.socket?.on("user-typing", callback);
//   }

//   onUserJoined(callback: (data: UserStatus) => void) {
//     this.socket?.on("user-joined", callback);
//   }

//   onUserLeft(callback: (data: UserStatus) => void) {
//     this.socket?.on("user-left", callback);
//   }

//   onMessageForwarded(callback: (data: { messageId: string; targetChatId: string; success: boolean }) => void) {
//     this.socket?.on("message-forwarded", callback);
//   }

//   onChatUpdated(
//     callback: (data: {
//       chatId: string;
//       lastMessage: { _id: string; content: string; senderName: string; createdAt: Date } | null;
//       lastMessageSentAt: Date | null;
//     }) => void
//   ) {
//     this.socket?.on("chat-updated", callback);
//   }

  
  
//   pinChat(chatId: string, pin: boolean) {
//     if (!this.socket || !this.isConnected) {
//       console.error("❌ cannot pin chat: Socket not connected");
//       return;
//     }
  
//     console.log("📤 Emitting pin-chat:", { chatId, pin, typeOfPin: typeof pin });
//     this.socket.emit("pin-chat", { chatId, pin });
//   }
  
  
//   onPinUpdated(callback: (data: { chatId: string; pin: boolean }) => void) {
//     this.socket?.on("pin-updated", callback);
//   }
  
//   onError(callback: (data: { message: string }) => void) {
//     this.socket?.on("error", callback);
//   }

//   removeAllListeners() {
//     this.socket?.removeAllListeners();
//   }
// }

// export const socketService = new SocketService();
// export default socketService;
