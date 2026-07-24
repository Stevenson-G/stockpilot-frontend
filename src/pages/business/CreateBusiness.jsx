import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Input from "../../components/forms/Input";
import Button from "../../components/forms/Button";

import { createBusiness } from "../../services/businessService";
import { getCurrentUser } from "../../services/authService";

import { useAuth } from "../../context/AuthContext";

export default function CreateBusiness() {

    const navigate = useNavigate();

    const { setUser } = useAuth();

    const [name, setName] = useState("");

    const [address, setAddress] = useState("");

    const [phone, setPhone] = useState("");

    const [email, setEmail] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await createBusiness({
                name,
                address,
                phone,
                email
            });

            const currentUser = await getCurrentUser();

            setUser(currentUser);

            navigate("/dashboard");

        } catch (error) {

            console.log(error);

        }

    }

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>Crear negocio</h1>

                <p>

                    Completa los datos para comenzar a utilizar el CRM.

                </p>

                <form onSubmit={handleSubmit}>

                    <Input
                        label="Nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <Input
                        label="Dirección"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                    />

                    <Input
                        label="Teléfono"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />

                    <Input
                        label="Correo electrónico"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <Button type="submit">

                        Crear negocio

                    </Button>

                </form>

            </div>

        </div>

    );

}