import React, { useState, useEffect } from "react";
import "./App.css";

const App = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Something went wrong");
                }

                const data = await response.json();
                setUsers(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) {
        return (
            <div className="container">
                <div className="loading">Loading users...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="error">Error: {error}</div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="user-grid">
                {users.map((user) => (
                    <div key={user.id} className="user-card">
                        <h3>{user.name}</h3>
                        <p>@{user.username}</p>
                        <p className="email">{user.email}</p>
                        <p className="company">{user.company.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default App;
