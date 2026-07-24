import { useState } from "react";

import { createInvitation } from "../../../services/businessService";

function InviteEmployeeForm() {

    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await createInvitation(email);

            alert("Invitación enviada.");

            setEmail("");

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Ha ocurrido un error."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <form onSubmit={handleSubmit}>

            <h3>Invitar empleado</h3>

            <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <button
                type="submit"
                disabled={loading}
            >
                {loading ? "Enviando..." : "Enviar invitación"}
            </button>

        </form>

    );

}

export default InviteEmployeeForm;