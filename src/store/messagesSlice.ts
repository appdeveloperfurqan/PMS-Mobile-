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
}

const initialState: MessagesState = {
  messages: [],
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
      const exists = state.messages.some(m => m._id === action.payload._id);
      if (!exists) {
        state.messages.push(action.payload);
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
  },
});

export const { setAllMessages, addMessage, updateMessage, removeMessage } = messagesSlice.actions;
export default messagesSlice.reducer;
