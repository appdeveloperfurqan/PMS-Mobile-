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
      const newMessage = action.payload.message; // payload IS the message
      console.log("first test index:::::", newMessage)
      const index = state.messages.findIndex(m => m.sId === newMessage.sId);
      if (index !== -1) {
        // Update existing message
        console.log("edit index:::::")
       

        state.messages[index] = {
          ...newMessage,
        };
       
      } else {
        // Add new message
        console.log("new index:::::",)
        state.messages = [ newMessage,...state.messages,];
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
      console.log("first deliver index:::::", state.messages[index]);
    
      if (index !== -1) {
        const existingMessage = state.messages[index];
        let updatedUserSettings;
        
          // ✅ update existing userSetting
          updatedUserSettings = [...existingMessage.userSettings,payload];
          console.log("first deliver12",updatedUserSettings,existingMessage)
          state.messages[index] = {
            ...existingMessage,
            userSettings: updatedUserSettings,
          };
          
        } 
    
        console.log("first deliver index:::::2", state.messages[index]);
      }
 
    


  },
});

export const { setAllMessages, addMessage, updateMessage, removeMessage,deliverMessage } = messagesSlice.actions;
export default messagesSlice.reducer;
