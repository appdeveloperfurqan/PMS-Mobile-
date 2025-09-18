import { apiSlice } from '../apiSlice'

export const taskSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        addTask: builder.mutation({
            query: (body) => ({
                url: 'tasks',
                method: 'POST',
                body,
            }),
        }),

        allTasks: builder.query({
            query: (params) => ({
                url: "projects",
                params,
            }),
        }),

    }),
    overrideExisting: false,
})

export const {
} = taskSlice
