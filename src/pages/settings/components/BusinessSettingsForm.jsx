import { useEffect, useState } from "react";

import Input from "../../../components/forms/Input";
import Button from "../../../components/forms/Button";
import { useAuth } from "../../../context/AuthContext";

import {
    getBusiness,
    updateBusiness
} from "../../../services/businessService";

export default function BusinessSettingsForm() {

    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    async function loadBusiness() {

        try {

            const business = await getBusiness();

            setName(business.name);
            setAddress(business.address);
            setPhone(business.phone ?? "");
            setEmail(business.email ?? "");

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadBusiness();

    }, []);

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await updateBusiness({
                name,
                address,
                phone,
                email
            });

            alert("Negocio actualizado correctamente");

        } catch (error) {

            console.log(error);

        }

    }

    if (loading) {

        return <p>Cargando...</p>;

    }

    return (

        <form onSubmit={handleSubmit}>

            <Input
                label="Nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={user?.role !== "owner"}
            />

            <Input
                label="Dirección"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                disabled={user?.role !== "owner"}
            />

            <Input
                label="Teléfono"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={user?.role !== "owner"}
            />

            <Input
                label="Correo electrónico"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={user?.role !== "owner"}
            />

            {user?.role === "owner" && (

                <Button type="submit">

                    Guardar cambios

                </Button>

            )}

        </form>

    );

}