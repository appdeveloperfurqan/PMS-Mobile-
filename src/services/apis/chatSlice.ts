import { cleanParams } from "@/utilities/helperFunctions";
import { apiSlice } from "../apiSlice";
import { CreateChatData } from "@/navigation/types";

type GetChatByIdParams = {
  chatId: string;
  userId: string;
};


export const chatApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getChatById: builder.query<any, GetChatByIdParams>({
      query: ({ chatId, userId }) => `chats/${chatId}?userId=${userId}`,
    }),

    getChatLists: builder.query<any, Record<string, any>>({
      query: (params) => ({
        url: "chats",
        params: cleanParams(params),
      }),
      providesTags: ["Chats"],
    }),
    getChatMessages: builder.query<any, { chatId: string; userId: string; page?: number; limit?: number }>({
      query: ({ chatId, userId, page = 1, limit = 20 }) =>
        `chats/${chatId}/messages?page=${page}&limit=${limit}`,
    }),
    createChat: builder.mutation<void, CreateChatData>({
      query: (data) => ({
        url: "chats",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Chats"],
    }),
    addChatMember: builder.mutation<void, { chatId: string; userId: { userId: string }[] }>({
      query: ({ chatId, userId }) => {
        console.log("Chat ID:", chatId);
        console.log("Users:", userId, "members");
        const members={members:userId}
        return {
          url: `chats/${chatId}/members`,
          method: "POST",
          body: members, // 👈 send array of { userId }
        };
      },
      invalidatesTags: ["Chats"],
    }),
    
  }),
});

export const {
  useGetChatByIdQuery,
  useGetChatListsQuery,
  useGetChatMessagesQuery,
  useCreateChatMutation,
  useAddChatMemberMutation
} = chatApi;
