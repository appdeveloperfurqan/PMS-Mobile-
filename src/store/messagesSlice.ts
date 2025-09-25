// messagesSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ChatMessage {
  _id: string;
  chatId: string;
  text: string;
  userId: string;
  createdAt: string;
  [key: string]: any;
}

interface MessagesState {
  messages: ChatMessage[]; // single array for all messages
  activeChatId: string | null;
  TypingState:any
}

const initialState: MessagesState = {
  messages: [],
  activeChatId: null,
  TypingState:{}
};

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    setAllMessages: (state, action: PayloadAction<ChatMessage[]>) => {
      // remove duplicates based on _id
      const existingIds = new Set(state.messages.map(m => m._id));
      const newMessages = action.payload.filter(m => !existingIds.has(m._id));
      state.messages.push(...newMessages);
    },
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      const newMessage = action.payload.message; // payload IS the message

      const index = state.messages.findIndex(m => m.sId === newMessage.sId);
      if (index !== -1) {
        // Update existing message
        state.messages[index] = {
          ...newMessage,
        };

      } else {

        state.messages = [newMessage, ...state.messages,];
        // state.messages.push(newMessage);
      }
    },
    updateMessage: (state, action: PayloadAction<ChatMessage>) => {
      const index = state.messages.findIndex(m => m._id === action.payload._id);
      if (index !== -1) state.messages[index] = action.payload;
    },
    removeMessage: (state, action: PayloadAction<string>) => {
      // optional: remove message by _id
      state.messages = state.messages.filter(m => m._id !== action.payload);
    },

    deliverMessage: (state, action: PayloadAction<any>) => {
      const payload = action.payload.data;
      // payload should look like { messageId, userSetting }

      const index = state.messages.findIndex(m => m._id === payload?.messageId);


      if (index !== -1) {
        const existingMessage = state.messages[index];
        let updatedUserSettings;

        // ✅ update existing userSetting
        updatedUserSettings = [...existingMessage.userSettings, payload];

        state.messages[index] = {
          ...existingMessage,
          userSettings: updatedUserSettings,
        };

      }

    },
    setActiveChatId: (state, action: PayloadAction<any>) => {
      state.activeChatId = action.payload;
    },


   readMessage: (state, action: PayloadAction<any>) => {
      const payload = action.payload; 

    console.log("dsadasdasd","dasdas",payload)
      const index = state.messages.findIndex(m => m._id === payload?.messageId);

      if (index !== -1) {
        const existingMessage = state.messages[index];

        // copy old userSettings
        let updatedUserSettings = [...(existingMessage.userSettings || [])];

        // find user in userSettings
        const userIndex = updatedUserSettings.findIndex(
          (u: any) => u.userId === payload.userId
        );

        if (userIndex !== -1) {
          // ✅ update existing userSetting
          updatedUserSettings[userIndex] = {
            ...updatedUserSettings[userIndex],
            ...payload,
          };
        } else {
          // ✅ add new userSetting
          updatedUserSettings.push(payload);
        }

        state.messages[index] = {
          ...existingMessage,
          userSettings: updatedUserSettings,
        };
      }
    },
    updateReadMessageUserSettings: (state, action: PayloadAction<any>) => {
      const { chatId, userId, readAt, messageIds } = action.payload;
      console.log("first", chatId, userId, readAt, messageIds)
      messageIds.forEach((msgId: string) => {
        const index = state.messages.findIndex(m => m._id === msgId);

        if (index !== -1) {
          const existingMessage = state.messages[index];
          let updatedUserSettings = [...(existingMessage.userSettings || [])];

          // check if this user already has a setting
          const userIndex = updatedUserSettings.findIndex(
            (u: any) => u.userId === userId
          );

          if (userIndex !== -1) {
            // ✅ update existing entry
            updatedUserSettings[userIndex] = {
              ...updatedUserSettings[userIndex],
              chatId,
              userId,
              readAt,
            };
          } else {
            // ✅ add new entry
            updatedUserSettings.push({ chatId, userId, readAt });
          }

          // update the message
          state.messages[index] = {
            ...existingMessage,
            userSettings: updatedUserSettings,
          };
        }
      });
    },
    addReaction: (
      state,
      action: PayloadAction<{
        messageId: string;
        reactionsCount: Record<string, number>;
        reactions: any[];
      }>
    ) => {
      const { messageId, reactionsCount, reactions } = action.payload;
      const index = state.messages.findIndex(m => m._id === messageId);
    
      if (index !== -1) {
        const existingMessage = state.messages[index];
        state.messages[index] = {
          ...existingMessage,
          reactionsCount,
          reactions,
        };
      }
    },
    
    removeReaction: (
      state,
      action: PayloadAction<{
        messageId: string;
        reactionsCount: Record<string, number>;
        reactions: any[];
      }>
    ) => {
      const { messageId, reactionsCount, reactions } = action.payload;
      const index = state.messages.findIndex(m => m._id === messageId);
    
      if (index !== -1) {
        const existingMessage = state.messages[index];
        state.messages[index] = {
          ...existingMessage,
          reactionsCount,
          reactions,
        };
      }
    },

    setTyping(
      state,
      action: PayloadAction<{
        chatId: string;
        userId: string;
        username: string;
        isTyping: boolean;
      }>
    ) {
      const { chatId, userId, username, isTyping } = action.payload;
    
      if (!state.TypingState[chatId]) {
        state.TypingState[chatId] = [];
      }
    
      if (isTyping) {
        
        const existingIndex = state.TypingState[chatId].findIndex(
          (u: any) => u.userId === userId
        );
    
        if (existingIndex !== -1) {
          state.TypingState[chatId][existingIndex] = {
            ...state.TypingState[chatId][existingIndex],
            isTyping: true,
          };
        } else {
          state.TypingState[chatId].push({ userId, username, isTyping: true });
        }
      } else {
        // ✅ Remove user when they stop typing
        state.TypingState[chatId] = state.TypingState[chatId].filter(
          (u: any) => u.userId !== userId
        );
    
        // optional: cleanup empty chats
        if (state.TypingState[chatId].length === 0) {
          delete state.TypingState[chatId];
        }
      }
    }
    






  },
});

export const { setAllMessages, addMessage, updateMessage, removeMessage, deliverMessage, setActiveChatId, readMessage, updateReadMessageUserSettings, addReaction, removeReaction,setTyping } = messagesSlice.actions;
export default messagesSlice.reducer;
