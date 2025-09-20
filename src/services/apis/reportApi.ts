import { DailyReport, ReportResponse } from "@/navigation/types"
import { apiSlice } from "../apiSlice"

export const reportApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        // ✅ Create new report
        addReport: builder.mutation<ReportResponse, DailyReport>({
            query: (body) => ({
                url: "reports",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Reports"],
        }),

        allReports: builder.query<ReportResponse, { page?: number; limit?: number; status?: string; type?: string; search?: string }>({
            query: (params) => ({
                url: "reports",
                params,
            }),
            providesTags: (result) =>
                result
                    ? [
                        ...result.data.map((r) => ({ type: "Reports" as const, id: r._id })),
                        { type: "Reports", id: "LIST" },
                    ]
                    : [{ type: "Reports", id: "LIST" }],
        }),

        reportDetail: builder.query<DailyReport, string>({
            query: (id) => `reports/${id}`,
            providesTags: (result, error, id) => [{ type: "Reports", id }],
        }),

        updateReport: builder.mutation<ReportResponse, { id: string; data: DailyReport }>({
            query: ({ id, data }) => ({
                url: `reports/${id}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: "Reports", id },
                { type: "Reports", id: "LIST" },
            ],
        }),

        deleteReport: builder.mutation<{ success: boolean; id: string }, string>({
            query: (id) => ({
                url: `reports/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                { type: "Reports", id },
                { type: "Reports", id: "LIST" },
            ],
        }),

    }),
    overrideExisting: false,
})

export const {
    useAddReportMutation,
    useAllReportsQuery,
    useReportDetailQuery,
    useUpdateReportMutation,
    useDeleteReportMutation,
} = reportApi
