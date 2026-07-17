import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const App1 = () => {
    const [search, setSearch] = useState("")
    const [data, setData] = useState([])
    const [filteredData, setFilteredData] = useState([])

    // Fetch data from API
    useEffect(() => {
        fetch("https://fakestoreapi.com/users")
            .then((res) => res.json())
            .then((data) => {
                setData(data);
                // console.log("Fetched data:", data);
                setFilteredData(data);
            })
            .catch((err) => console.error("Error fetching data:", err));
    }, []);
    // Filter data based on search input

    useEffect(() => {

        const results = data.filter((item) =>
            ` ${item.name.firstname} ${item.name.lastname}`
                .toLowerCase()
                .includes(search.toLowerCase())
        );
        setFilteredData(results);
    }, [search,data])


    return (
        <div className='flex flex-col items-center p-6 bg-gray-100 min-h-screen'>
            <h2 className='text-center text-2xl font-bold  mb-2 bg-gradient-to-r from-gray-400 to-gray-700 text-transparent bg-clip-text'>Search data</h2>
            <div className='flex flex-col w-full max-w-md items-center'>
                <input type="text"
                    placeholder='Search by value...'
                    className='border border-gray-300 rounded-lg px-4 py-2 mb-6 w-full  shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div className='w-full max-w-md'>
                {
                    filteredData.length > 0 ? (
                        <div className='w-full max-w-md bg-white rounded-lg shadow-md p-4'>
                            {filteredData.map((item) => (
                                <div key={item.id} className='border-b border-gray-200 py-2 px-2 hover:bg-gray-50'>
                                    <p className='font-semibold'>{item.name.firstname} {item.name.lastname}</p>
                                    <p className='text-sm text-gray-500'>{item.email}</p>
                                </div>
                            ))}
                        </div>
                    )
                        : (
                            <p className='text-gray-500 text-center'>No data found</p>
                        )
                }
            </div>
        </div>
    )
}

export default App1