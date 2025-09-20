import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { BASE_URL } from '@/utilities/var'
import { RootState } from '@/store/store'

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState
    const token = state?.auth?.token
console.log(token)
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
    return headers
  },
})

const loggingBaseQuery: typeof baseQuery = async (args, api, extraOptions) => {
  // Get method, url, params, body from args
  const method =
    typeof args === 'string'
      ? 'GET'
      : args.method?.toUpperCase() || 'GET'

  const url =
    typeof args === 'string'
      ? `${BASE_URL}${args}`
      : `${BASE_URL}${args.url}`

  const params =
    typeof args === 'string'
      ? null
      : args.params ?? null

  const body =
    typeof args === 'string'
      ? null
      : args.body ?? null

  // Make the API call
  const result = await baseQuery(args, api, extraOptions)

  if (params) console.log('📎 PARAMS   =>', params)
  if (body) console.log('📦 BODY     =>', body)
  console.log('📥 RESPONSE =>', result)

  return result
}

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: loggingBaseQuery,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  tagTypes: ['User', 'projects', 'Users', 'Chats', 'Tasks', 'Reports'] as const,
  endpoints: () => ({}),
})
