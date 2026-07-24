import { Navigate, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import Button from "../../components/forms/Button";

export default function Welcome() {

    const navigate = useNavigate();

    const { user } = useAuth();

    if (user?.has_business) {

        return <Navigate to="/dashboard" replace />;

    }

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>¡Bienvenido!</h1>

                <p>

                    Tu cuenta se ha creado correctamente.

                </p>

                <p>

                    Para comenzar necesitas crear un negocio o aceptar una invitación.

                </p>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                        marginTop: "2rem"
                    }}
                >

                    <Button
                        onClick={() => navigate("/create-business")}
                    >
                        Crear negocio
                    </Button>

                    <Button
                        onClick={() => navigate("/accept-invitation")}
                    >
                        Aceptar invitación
                    </Button>

                </div>

            </div>

        </div>

    );

}