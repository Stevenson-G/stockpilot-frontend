import { useState } from "react";

import { createInvitation } from "../../../services/businessService";

import Button from "../../../components/forms/Button";

export default function InviteEmployeeModal({ onClose }) {

    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await createInvitation(email);

            alert("Invitación enviada.");

            onClose();

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "No se pudo enviar la invitación."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h2>Invitar empleado</h2>

                <form className="invite-form" onSubmit={handleSubmit}>

                    <label>

                        Correo electrónico

                    </label>

                    <input
                        type="email"
                        placeholder="usuario@correo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <div className="modal-actions">

                        <Button
                            type="button"
                            onClick={onClose}
                        >
                            Cancelar
                        </Button>

                        <Button
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Enviando..." : "Invitar"}
                        </Button>

                    </div>

                </form>

            </div>

        </div>

    );

}