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
  }),
});

export const { useGetChatByIdQuery } = chatApi;
