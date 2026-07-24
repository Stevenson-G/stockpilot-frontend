import "../../styles/settings.css";

import { useState } from "react";

import BusinessSettingsForm from "./components/BusinessSettingsForm";
import MembersTable from "./components/MembersTable";
import InviteEmployeeModal from "./components/InviteEmployeeModal";
import { useAuth } from "../../context/AuthContext";


export default function Settings(){

    const [showInviteModal, setShowInviteModal] = useState(false);
    const { user } = useAuth();

    return(

        <div className="settings-container">

            <div className="settings-card">

                <h1>Configuración</h1>

                <BusinessSettingsForm/>

            </div>

            <div className="settings-card">

                <div className="members-header">

                    <h2>Empleados</h2>

                    {user?.role === "owner" && (

                        <button
                            className="invite-button"
                            onClick={() => setShowInviteModal(true)}
                        >
                            + Invitar empleado
                        </button>

                    )}

                </div>

                <MembersTable/>

            </div>

            {
                showInviteModal && (

                    <InviteEmployeeModal
                        onClose={() => setShowInviteModal(false)}
                    />

                )
            }

        </div>

    );

}