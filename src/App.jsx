import "./styles/table.css";

import { Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/dashboard/Dashboard";
import Products from "./pages/products/Products";
import Categories from "./pages/categories/Categories";
import Sales from "./pages/sales/Sales";
import Settings from "./pages/settings/Settings";
import Welcome from "./pages/welcome/Welcome";
import ProtectedRoute from "./routes/ProtectedRoute";
import Layout from "./components/layout/Layout";
import CreateBusiness from "./pages/business/CreateBusiness";
import AcceptInvitation from "./pages/business/AcceptInvitation";

function App() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/welcome"
                element={<Welcome />}
            />

            <Route
                path="/create-business"
                element={<CreateBusiness />}
            />

            <Route
                path="/accept-invitation"
                element={<AcceptInvitation />}
            />

            <Route
                element={
                    <ProtectedRoute>
                        <Layout />
                    </ProtectedRoute>
                }
            >

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/products"
                    element={<Products />}
                />

                <Route
                    path="/categories"
                    element={<Categories />}
                />

                <Route
                    path="/sales"
                    element={<Sales />}
                />

                <Route
                    path="/settings"
                    element={<Settings />}
                />

            </Route>

        </Routes>

    );

}

export default App;