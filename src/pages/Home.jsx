import React, { useEffect, useState } from 'react'
import Suggestions from '../components/Suggestions'
import { fetchSuggestions } from '../utils/utils'

const Home = () => {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])

    useEffect(() => {
        const timeout = setTimeout(async () => {
            const suggestions = await fetchSuggestions(query);
            setResults(suggestions);
        }, 300);

        return () => clearTimeout(timeout)
    }, [query])
    return (
        <Suggestions query={query} setQuery={setQuery} results={results} />
    )
}

export default Home