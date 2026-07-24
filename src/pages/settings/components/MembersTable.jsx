import { useEffect, useState } from "react";

import { getBusinessMembers } from "../../../services/businessService";
import { useAuth } from "../../../context/AuthContext";

export default function MembersTable() {

    const [members, setMembers] = useState([]);
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadMembers();

    }, []);

    async function loadMembers() {

        try {

            const data = await getBusinessMembers();

            setMembers(data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <p>Cargando empleados...</p>;

    }

    return (

        <div className="members-table">

            <table>

                <thead>

                    <tr>

                        <th>Nombre</th>

                        <th>Correo</th>

                        <th>Rol</th>

                        <th>Acciones</th>

                    </tr>

                </thead>

                <tbody>

                    {members.map(member => (

                        <tr key={member.id}>

                            <td>{member.name}</td>

                            <td>{member.email}</td>

                            <td>{member.role}</td>

                            <td>

                                {user?.role === "owner" && member.role !== "owner" && (

                                    <button>

                                        Eliminar

                                    </button>

                                )}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}