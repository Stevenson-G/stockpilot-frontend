import { useNavigate } from "react-router-dom";

import Button from "../forms/Button";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    function handleLogout() {

        logout();

        navigate("/");

    }

    return (

        <header className="navbar">

            <h2>StockPilot</h2>

            <div className="navbar-user">

                <span>
                    {user?.name}
                </span>

                <Button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Cerrar sesión
                </Button>

            </div>

        </header>

    );

}