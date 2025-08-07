import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../constants';
import "../styles/Form.css"



export default function Form({ route, method }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const name = method === "login" ? "Login" : "Register";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await api.post(route, { username, password });
            if (method === "login") {
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
                navigate("/");
            } else {
                navigate("/login");
            }
        } catch (error) {
            alert(error.response?.data?.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-wrapper">
            <form onSubmit={handleSubmit} className='auth-form'>
                <h1 className="form-title">{name}</h1>
                
                <div className="input-group">
                    <input 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        placeholder="Username" 
                        required
                    />
                    <span className="input-icon">👤</span>
                </div>
                
                <div className="input-group">
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        placeholder="Password" 
                        required
                    />
                    <span className="input-icon">🔒</span>
                </div>
                {/* {loading && <LoadingIndicator/>} */}
                <button className='submit-button' type='submit' disabled={loading}>
                    {loading ? (
                        <span className="spinner"></span>
                    ) : (
                        name
                    )}
                </button>
                
                {method === "login" ? (
                    <p className="form-footer">
                        Don't have an account? <a href="/register">Register</a>
                    </p>
                ) : (
                    <p className="form-footer">
                        Already have an account? <a href="/login">Login</a>
                    </p>
                )}
            </form>
        </div>
    );
}


