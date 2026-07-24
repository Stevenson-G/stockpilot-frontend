import { NavLink } from "react-router-dom";
import {
    FaChartPie,
    FaBox,
    FaTags,
    FaCashRegister,
    FaCog
} from "react-icons/fa";

export default function Sidebar() {
    return (
        <aside className="sidebar">

            <h2 className="logo">
                StockPilot
            </h2>

            <nav>

                <NavLink to="/dashboard">
                    <FaChartPie />
                    Dashboard
                </NavLink>

                <NavLink to="/products">
                    <FaBox />
                    Productos
                </NavLink>

                <NavLink to="/categories">
                    <FaTags />
                    Categorías
                </NavLink>

                <NavLink to="/sales">
                    <FaCashRegister />
                    Ventas
                </NavLink>

                <NavLink to="/settings">
                    <FaCog />
                    Configuración
                </NavLink>

            </nav>

        </aside>
    );
}