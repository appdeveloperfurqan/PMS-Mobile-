import { cleanParams } from "@/utilities/helperFunctions";
import { apiSlice } from "../apiSlice";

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
    getChatMessages:builder.query<any, GetChatByIdParams>({
      query: ({ chatId, userId }) => `chats/${chatId}?userId=${userId}`,
    }),
  }),
});

export const {
  useGetChatByIdQuery,
  useGetChatListsQuery,
  useGetChatMessagesQuery,
} = chatApi;
