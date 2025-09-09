import { apiSlice } from "../apiSlice";

type GetAllUsersParams = {
  page?: number;
  limit?: number;
  role?: string;
  department?: string;
};

type GetUserByIdParams = {
  userId: string;
};

export const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query<any, GetAllUsersParams>({
      query: ({ page = 1, limit = 10, role, department }) => {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });

        if (role) params.append("role", role);
        if (department) params.append("department", department);

        return `users?${params.toString()}`;
      },
      providesTags: ["Users"], // Helps with cache invalidation after delete
    }),

    getUserById: builder.query<any, GetUserByIdParams>({
      query: ({ userId }) => `users/${userId}`,
      providesTags: (_, __, { userId }) => [{ type: "Users", id: userId }],
    }),
    getUsersStats: builder.query<any, void>({
      query: () => `users/stats`,
      providesTags: ["Users"],
    }),
    getAllManagers: builder.query<any, void>({
      query: () => `users?role=pm`,
      providesTags: ["Users"],
    }),
    getAllClients: builder.query<any, void>({
      query: () => `users?role=client`,
      providesTags: ["Users"],
    }),
    createUser: builder.mutation<any, any>({
      query: (body) => ({
        url: "users",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Users"],
    }),
    updateUser: builder.mutation<any, any>({
      query: ({ userId, ...body }) => ({
        url: `users/${userId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Users"],
    }),
    deleteUser: builder.mutation<any, GetUserByIdParams>({
      query: ({ userId }) => ({
        url: `users/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useGetUsersStatsQuery,
  useGetAllManagersQuery,
  useGetAllClientsQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;
