import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import React, { useEffect, useState } from 'react'
import { fetchSuggestions } from '../utils/utils'
import Suggestions from '../components/Suggestions'

const ReactQuery = () => {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState(query)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  const { data: results } = useQuery({
    queryKey: ['suggestions', debouncedQuery],
    queryFn: () => fetchSuggestions(debouncedQuery),
  })

  return (
    <Suggestions query={query} setQuery={setQuery} results={results ?? []} />
  )
}
export default ReactQuery