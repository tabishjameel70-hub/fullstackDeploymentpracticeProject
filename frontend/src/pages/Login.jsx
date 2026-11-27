import React from 'react';
import axios from 'axios'
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const [formData, setformData] = useState({
        email: '',
        password: ''
    })
    const [error, seterror] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
     const handleChange = (e) => {
        setformData({ ...formData, [e.target.name]: e.target.value });
    };
    async function handleLogin(e) {
        e.preventDefault();
        setIsLoading(true);
        seterror(null);
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/login`, formData);
            localStorage.setItem("token", response.data.token);
            setformData(response.data);
            navigate('/');
        } catch (error) {
            seterror(error.response?.data?.message || 'Failed to find account. Please try again.');
            setformData([]);
        } finally {
            setIsLoading(false);
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <form className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    Sign In
                </h2>

                <div className="mb-5">
                    <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        value={formData.email}
                        name='email'
                        onChange={handleChange}
                        type="email"
                        placeholder="you@example.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="mb-6">
                    <label
                        htmlFor="password"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        name='password'
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    onClick={handleLogin}
                    className="w-full py-2.5 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition cursor-pointer"
                >
                    Log In
                </button>
                <span>create an Account? <a href="/signup">signup</a> </span>
            </form>
        </div>
    );
};

export default Login;