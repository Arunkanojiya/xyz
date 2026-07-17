import React, { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Fetch users from API
  useEffect(() => {
    fetch("https://fakestoreapi.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // Filter when search changes
  useEffect(() => {
    const results = users.filter((user) =>
      `${user.name.firstname} ${user.name.lastname}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
    setFilteredUsers(results);
  }, [search, users]);

  return (
    <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">User Search</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name..."
        className="border border-gray-300 rounded-lg px-4 py-2 mb-6 w-full max-w-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* User List */}
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className="border-b border-gray-200 py-2 px-2 hover:bg-gray-50"
            >
              <p className="font-semibold">
                {user.name.firstname} {user.name.lastname}
              </p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No users found</p>
        )}
      </div>
    </div>
  );
}
