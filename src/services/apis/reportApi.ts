import { apiSlice } from "../apiSlice"

export const reportApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        addReport: builder.mutation({
            query: (body) => ({
                url: "tasks",
                method: "POST",
                body,
            }),
        })


    }),
    overrideExisting: false,
})

export const {
    useAddReportMutation,
} = reportApi