export default function SummaryCards({ summary }) {

    return (

        <div className="summary-grid">

            <div className="summary-card">

                <h3>Ventas</h3>

                <p>{summary.total_sales}</p>

            </div>

            <div className="summary-card">

                <h3>Ingresos</h3>

                    <p>{Number(summary.total_revenue).toFixed(2)} €</p>

            </div>

            <div className="summary-card">

                <h3>Venta media</h3>

                <p>{Number(summary.average_sale).toFixed(2)} €</p>

            </div>

            <div className="summary-card">

                <h3>Productos vendidos</h3>

                <p>{summary.products_sold}</p>

            </div>

        </div>

    );

}