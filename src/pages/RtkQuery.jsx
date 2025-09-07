import React, { useEffect, useState } from 'react'
import Suggestions from '../components/Suggestions'
import { useGetSuggestionsQuery } from '../utils/redux-store/api/suggestions'

const RtkQuery = () => {
    const [query, setQuery] = useState('')
    const [debouncedQuery, setDebouncedQuery] = useState(query)

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedQuery(query)
        }, 300)

        return () => {
            clearTimeout(timeout)
        }
    }, [query])

    const { data: results } = useGetSuggestionsQuery(debouncedQuery)
    return (
        <Suggestions query={query} setQuery={setQuery} results={results?.[1] ?? []} />
    )
}

export default RtkQuery