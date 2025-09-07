import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { YOUTUBE_SUGGESTION_API } from '../../constants'

export const suggestionApi = createApi({
  reducerPath: 'suggestionApi',
  baseQuery: fetchBaseQuery({ baseUrl: YOUTUBE_SUGGESTION_API }),
  endpoints: (builder) => ({
    getSuggestions: builder.query({
      query: (query) => `${query}`,
    }),
  }),
})

export const { useGetSuggestionsQuery } = suggestionApi