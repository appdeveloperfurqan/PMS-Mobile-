import { cleanParams } from "@/utilities/helperFunctions";
import { apiSlice } from "../apiSlice";
import { ChatItem, CreateChatData, CreateChatResponse } from "@/navigation/types";

type GetChatByIdParams = {
  chatId: string;
  userId: string;
};


export const chatApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getChatById: builder.query<any, GetChatByIdParams>({
      query: ({ chatId, userId }) => `chats/${chatId}?userId=${userId}`,
    }),

    getChatLists: builder.query<any, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => ({
        url: `chats`,
        params: { page, limit },
      }),
      providesTags: (result) =>
        result?.data?.map((chat: any) => ({ type: "Chats", id: chat._id })) || [
          { type: "Chats", id: "LIST" },
        ],
    }),

    getChatMessages: builder.query<any, { chatId: string; userId: string; page?: number; limit?: number }>({
      query: ({ chatId, userId, page = 1, limit = 20 }) =>
        `chats/${chatId}/messages?page=${page}&limit=${limit}`,
    }),
    createChat: builder.mutation<CreateChatResponse, CreateChatData>({
      query: (data) => ({
        url: "chats",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Chats"],
    }),
    addChatMember: builder.mutation<void, { chatId: string; userId: { userId: string }[] }>({
      query: ({ chatId, userId }) => {
        const members = { members: userId }
        return {
          url: `chats/${chatId}/members`,
          method: "POST",
          body: members, // 👈 send array of { userId }
        };
      },
      invalidatesTags: ["Chats"],
    }),
    removeChatMember: builder.mutation<void, { chatId: string; userId: string }>({
      query: ({ chatId, userId }) => ({
        url: `chats/${chatId}/members/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Chats"], // Invalidate chats to refresh UI
    }),

    chatDetail: builder.query<any, { chatId: string }>({
      query: ({ chatId }) => ({
        url: `chats/${chatId}`,
      }),
      providesTags: ["Chats"],
    }),

    updateChatDetail: builder.mutation<
      any,
      { chatId: string; body: { name?: string; projectName?: string; profilePicture?: string } }
    >({
      query: ({ chatId, body }) => ({
        url: `chats/${chatId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (result, error, { chatId }) => [
        { type: "Chats", id: chatId },
        { type: "Chats", id: "LIST" },
      ],
    }),

  }),
});

export const {
  useGetChatByIdQuery,
  useGetChatListsQuery,
  useGetChatMessagesQuery,
  useCreateChatMutation,
  useAddChatMemberMutation,
  useRemoveChatMemberMutation,
  useChatDetailQuery,
  useUpdateChatDetailMutation
} = chatApi;
