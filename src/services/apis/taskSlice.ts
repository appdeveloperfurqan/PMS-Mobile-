import { AllTasksResponse, DropDownItem, Subtask } from "@/navigation/types"
import { apiSlice } from "../apiSlice"

interface Task {
    _id: string
    title: string
    description: string
    projectId: any
    assignee?:  any
    // projectId: string | DropDownItem
    // assignee?: string | DropDownItem
    priority: string
    status: string
    dueDate: string
    subtasks: Subtask[]
    category?: string
    timeTracked?: number
    estimatedTime?: number
    progress?: number
}


export const taskSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        addTask: builder.mutation<Task, Partial<Task>>({
            query: (body) => ({
                url: "tasks",
                method: "POST",
                body,
            }),
            invalidatesTags: [{ type: "Tasks", id: "LIST" }],
        }),


        allTasks: builder.query<
            AllTasksResponse,
            {
                page?: number
                limit?: number
                status?: string
                priority?: string
                category?: string
                search?: string
                projectId?: string
            }
        >({
            query: (params) => ({
                url: 'tasks',
                params,
            }),
            providesTags: (result) =>
                result
                    ? [
                        ...result.data.map((task) => ({ type: 'Tasks' as const, id: task._id })),
                        { type: 'Tasks', id: 'LIST' },
                    ]
                    : [{ type: 'Tasks', id: 'LIST' }],
        }),

        taskDetail: builder.query<{ data: Task }, string>({
            query: (id) => `tasks/${id}`,
            providesTags: (result, error, id) => [{ type: "Tasks", id }],
        }),


        updateTask: builder.mutation<Task, { id: string; data: Partial<Task> }>({
            query: ({ id, data }) => ({
                url: `tasks/${id}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: "Tasks", id },
                { type: "Tasks", id: "LIST" },
            ],
        }),

        deleteTask: builder.mutation<{ success: boolean; id: string }, string>({
            query: (id: string) => ({
                url: `tasks/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [
                { type: "Tasks", id },
                { type: "Tasks", id: "LIST" },
            ],
        }),

    }),
    overrideExisting: false,
})

export const {
    useAddTaskMutation,
    useAllTasksQuery,
    useTaskDetailQuery,
    useUpdateTaskMutation,
    useDeleteTaskMutation
} = taskSlice