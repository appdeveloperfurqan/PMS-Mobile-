import { apiSlice } from "../apiSlice";

interface PresignedUrlRequest {
  fileName: string;
  fileType: string;
  fileSize: number;
}

interface PresignedUrlResponse {
  uploadUrl: string;
  fileUrl: string;
}

export const preSignedUrlApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    generatePresignedUrl: builder.mutation<PresignedUrlResponse, PresignedUrlRequest>({
      query: (body) => ({
        url: "s3/presigned-url",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useGeneratePresignedUrlMutation } = preSignedUrlApi;
