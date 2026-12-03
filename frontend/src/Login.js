import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Login({ onLogin })
{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) =>
    {
        e.preventDefault();

        try
        {
            const response = await axios.post(
                "http://localhost:3500/login",
                {
                    email,
                    password
                }
            );

            alert(response.data.message);

            onLogin();
            setEmail("");
            setPassword("");

            // Navigate to Main.js
            navigate("/main");
        }
        catch (err)
        {
            alert(
                err.response?.data?.message ||
                "Login Failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <form onSubmit={handleLogin}>

                <h2>Bus User Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    required
                />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;
