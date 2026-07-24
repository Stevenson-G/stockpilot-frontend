import {
    ResponsiveContainer,
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

export default function SalesChart({ data }) {

    return (

        <div className="chart-card">

            <h2>Ventas últimos 7 días</h2>

            <ResponsiveContainer
                width="100%"
                height={300}
            >

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="date" />

                    <YAxis />

                    <Tooltip />

                    <Bar dataKey="sales" />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}