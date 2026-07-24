import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import Button from "../../components/forms/Button";
import { getCurrentUser } from "../../services/authService";

import {
    getMyInvitations,
    acceptInvitation
} from "../../services/businessService";

import "./acceptInvitation.css";

export default function AcceptInvitation() {

    const navigate = useNavigate();

    const { setUser } = useAuth();

    const [invitations, setInvitations] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadInvitations();

    }, []);

    const loadInvitations = async () => {

        try{

            const data = await getMyInvitations();

            setInvitations(data);

        }catch(error){

            alert(
                error.response?.data?.detail ||
                "No se pudieron cargar las invitaciones."
            );

        }finally{

            setLoading(false);

        }

    };

    const handleAccept = async (token) => {

        try {

            await acceptInvitation(token);

            const currentUser = await getCurrentUser();

            setUser(currentUser);

            navigate("/dashboard");

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "No se pudo aceptar la invitación."
            );

        }

    };

    if(loading){

        return <p>Cargando...</p>;

    }

    return(

        <div className="login-container">

            <div className="login-card">

                <h1>Aceptar invitación</h1>

                {
                    invitations.length === 0 && (

                        <p>

                            No tienes invitaciones pendientes.

                        </p>

                    )
                }

                {

                    invitations.map(invitation => (

                        <div
                            key={invitation.id}
                            className="invitation-card"
                        >

                            <h3>

                                {invitation.business_name}

                            </h3>

                            <p>

                                Estado: {invitation.status}

                            </p>

                            <Button
                                onClick={() => handleAccept(invitation.token)}
                            >
                                Aceptar
                            </Button>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}