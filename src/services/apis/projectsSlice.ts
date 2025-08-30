import { cleanParams } from '@/utilities/helperFunctions'
import { apiSlice } from '../apiSlice'

interface SigninRequest {
    email: string
    password: string
}
interface SigninResponse {
    token: string
    user: { id: string; name: string; email: string }
}

export const projectsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        signin: builder.mutation<SigninResponse, SigninRequest>({
            query: (body) => ({
                url: 'auth/login',
                method: 'POST',
                body,
            }),
        }),
        allProjects: builder.query({
            query: (params: Record<string, any>) => {
                return {
                    url: "projects",
                    params: cleanParams(params),
                };
            },
            providesTags: ["projects"],
        }),

        getProjectById: builder.query({
            query: (id) => `projects/${id}`,
            // providesTags: ["projects"],
        }),
        getProjectsStats: builder.query({
            query: () => `projects/stats/dashboard`,
            providesTags: ["projects"],
        }),
        getProjectsChats: builder.query({
            query: (params) => {
                console.log('params::::::', params)
                return `chats/project/${params?.projectId}?userId=${params?.userId}`
            },
            providesTags: ["projects"],
        }),

    }),
    overrideExisting: false,
})

export const {
    useSigninMutation,
    useAllProjectsQuery,
    useGetProjectByIdQuery,
    useGetProjectsStatsQuery,
    useGetProjectsChatsQuery

} = projectsApi
