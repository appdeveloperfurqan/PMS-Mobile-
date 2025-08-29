import { apiSlice } from '../apiSlice'

// Example request/response types
// (adjust according to your backend API contracts)
interface SigninRequest {
  email: string
  password: string
}
interface SigninResponse {
  token: string
  user: { id: string; name: string; email: string }
}

interface SignupRequest {
  role: string
  name: string
  email: string
  password: string
}
interface GenericResponse {
  message: string
  success: boolean
}

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    signin: builder.mutation<SigninResponse, SigninRequest>({
      query: (body) => ({
        url: 'auth/login',
        method: 'POST',
        body,
      }),
    }),

    signup: builder.mutation<GenericResponse, SignupRequest>({
      query: ({ role, ...body }) => ({
        url: `auth/register?type=${role}`,
        method: 'POST',
        body,
      }),
    }),

    sendOtp: builder.mutation<GenericResponse, { email: string }>({
      query: (body) => ({
        url: 'otp/send',
        method: 'POST',
        body,
      }),
    }),

    accountVerification: builder.mutation<GenericResponse, { otp: string }>({
      query: (body) => ({
        url: 'otp/account-verification',
        method: 'POST',
        body,
      }),
    }),

    verifyForgotPassword: builder.mutation<GenericResponse, { otp: string; email: string }>({
      query: (body) => ({
        url: 'forget-password/verify-otp',
        method: 'POST',
        body,
      }),
    }),

    resetPassword: builder.mutation<GenericResponse, { email: string; newPassword: string }>({
      query: (body) => ({
        url: 'forget-password/reset',
        method: 'POST',
        body,
      }),
    }),

    changePassword: builder.mutation<GenericResponse, { currentPassword: string; newPassword: string }>({
      query: (body) => ({
        url: 'auth/change-password',
        method: 'PUT',
        body,
      }),
    }),

    updateProfile: builder.mutation<GenericResponse, { name?: string; email?: string }>({
      query: (body) => ({
        url: 'auth/update-profile',
        method: 'PATCH',
        body,
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useSigninMutation,
  useSignupMutation,
  useSendOtpMutation,
  useAccountVerificationMutation,
  useVerifyForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useUpdateProfileMutation,
} = authApi
