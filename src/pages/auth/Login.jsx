import { useState } from "react";

import Input from "../../components/forms/Input";
import Button from "../../components/forms/Button";

import {
    login,
    getCurrentUser
} from "../../services/authService";

import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {

    const navigate = useNavigate();

    const { setUser } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const data = await login(email, password);

            console.log(data);

            localStorage.setItem(
                "token",
                data.access_token
            );

            const currentUser = await getCurrentUser();

            setUser(currentUser);

            if (currentUser.has_business) {

                navigate("/dashboard");

            } else {

                navigate("/welcome");

            }

        } catch (error) {

            console.log("ERROR:", error);

            console.log("response:", error.response);

            console.log("data:", error.response?.data);

            console.log("status:", error.response?.status);

            console.log("message:", error.message);

        }
    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>CRM Negocios</h1>

                <p>
                    Gestiona tu empresa fácilmente
                </p>

                <form onSubmit={handleSubmit}>

                    <Input
                        label="Correo electrónico"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        required
                    />

                    <Input
                        label="Contraseña"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="********"
                        required
                    />

                    <Button type="submit">
                        Iniciar sesión
                    </Button>

                </form>

                <p className="auth-link">

                    ¿No tienes cuenta?{" "}

                    <span onClick={() => navigate("/register")}>

                        Crear cuenta

                    </span>

                </p>

            </div>

        </div>

    );

}