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

export interface CreateProject {
    name: string;
    description: string;
    platform: 'web' | 'mobile' | 'both' | 'web-mobile' | 'desktop' | 'api' | 'other';
    aiModule?: boolean;
    rndProject?: boolean;
    hasBlocker?: boolean;
    backendTechnology: string;
    status?: 'planning' | 'figma' | 'frontend' | 'backend' | 'testing' | 'blocker' | 'on-hold' | 'stopped' | 'completed';
    priority?: 'low' | 'medium' | 'high' | 'critical';
    startDate?: Date | string;
    endDate?: Date | string;
    timeline?: Date | string;
    assignedPM?: string;
    assignedTeam?: Array<{
        userId: string;
        projectRole?: string;
        allocation?: string;
        joiningDate?: Date;
    }>;
    client?: string;
    requirements: string;
    createdBy: string;
    documents?: Array<{
        name: string;
        uploadedAt: string;
        type: string;
        url?: string;
        fileKey?: string;
    }>;
}
export interface updateProject  {
    id: string;
    data: CreateProject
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
            query: (params: Record<string, any>) => ({
                url: "projects",
                params: cleanParams(params),
            }),
            providesTags: ["projects"],
        }),
        getProjectById: builder.query({
            query: (id) => `projects/${id}`,
        }),
        getProjectsStats: builder.query({
            query: () => `projects/stats/dashboard`,
            providesTags: ["projects"],
        }),
        getProjectsChats: builder.query({
            query: (params) =>
                `chats/project/${params?.projectId}?userId=${params?.userId}`,
            providesTags: ["projects"],
        }),
        createProject: builder.mutation<void, CreateProject>({
            query: (data) => ({
                url: "projects",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["projects"],
        }),
        updateProject: builder.mutation<void, updateProject>({
            query: (data) => ({
                url: `projects/${data.id}`,
                method: "PUT",
                body: data?.data,
            }),
            invalidatesTags: ["projects"],
        })
    }),
    overrideExisting: false,
})

export const {
    useSigninMutation,
    useAllProjectsQuery,
    useGetProjectByIdQuery,
    useGetProjectsStatsQuery,
    useGetProjectsChatsQuery,
    useCreateProjectMutation,
    useUpdateProjectMutation
} = projectsApi
