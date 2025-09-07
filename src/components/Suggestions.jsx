import React from 'react'

const Suggestions = ({ query, setQuery, results }) => {
    return (
        <div className='flex justify-center py-4'>
            <input type="text" placeholder='Search' className='w-[600px] p-2 rounded-2xl px-4 bg-gray-800 text-white' value={query} onChange={e => setQuery(e.target.value)} />
            <div className='absolute top-36 px-4 bg-zinc-900 rounded-lg shadow-lg mt-2 w-[600px] max-h-[300px] overflow-y-auto'>
                {results.map((result, index) => (
                    <div key={index} className='p-2 hover:bg-gray-800 rounded-md cursor-pointer text-white'>
                        {result}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Suggestions