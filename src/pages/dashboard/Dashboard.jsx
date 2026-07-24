import { useEffect, useState } from "react";

import SummaryCards from "./components/SummaryCards";
import RevenueChart from "./components/RevenueChart";
import SalesChart from "./components/SalesChart";

import {
    getSummary,
    getMonthlyRevenue,
    getLast7DaysSales
} from "../../services/dashboardService";

export default function Dashboard() {

    const [summary, setSummary] = useState(null);
    const [last7Days, setLast7Days] = useState([]);
    const [monthlyRevenue, setMonthlyRevenue] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {

        try {

            const [
                summaryData,
                revenueData,
                salesData
            ] = await Promise.all([

                getSummary(),

                getMonthlyRevenue(),

                getLast7DaysSales()

            ]);

            setSummary(summaryData);
            setMonthlyRevenue(revenueData);
            setLast7Days(salesData);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    if (loading) {
        return <h2>Cargando...</h2>;
    }

    return (

        <div className="dashboard-content">

            <h1>Dashboard</h1>

            <SummaryCards summary={summary} />

            <div className="charts-grid">

                <RevenueChart
                    data={monthlyRevenue}
                />

                <SalesChart
                    data={last7Days}
                />

            </div>

        </div>

    );

}