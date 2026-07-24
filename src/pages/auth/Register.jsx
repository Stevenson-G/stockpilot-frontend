import { useState } from "react";

import { useNavigate } from "react-router-dom";

import Input from "../../components/forms/Input";
import Button from "../../components/forms/Button";

import { register } from "../../services/authService";

export default function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        console.log({
            name,
            email,
            password,
            confirmPassword
        });

        if (password !== confirmPassword) {

            return;

        }

        try {

            await register({
                name,
                email,
                password
            });

            navigate("/");

        } catch (error) {

            console.error(error);

            alert("Error");

        }

    }

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>Crear cuenta</h1>

                <p>
                    Regístrate para comenzar
                </p>

                <form onSubmit={handleSubmit}>

                    <Input
                        label="Nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nombre"
                        required
                    />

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

                    <Input
                        label="Confirmar contraseña"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="********"
                        required
                    />

                    <Button type="submit">
                        Crear cuenta
                    </Button>

                </form>

            </div>

        </div>

    );

}