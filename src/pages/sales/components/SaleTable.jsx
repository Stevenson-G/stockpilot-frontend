import Button from "../../../components/forms/Button";

export default function SaleTable({
    sales,
    onView
}) {

    if (sales.length === 0) {

        return <p>No hay ventas registradas.</p>;

    }

    return (

        <table className="data-table">

            <thead>

                <tr>

                    <th>ID</th>
                    <th>Fecha</th>
                    <th>Productos</th>
                    <th>Total</th>
                    <th>Acciones</th>

                </tr>

            </thead>

            <tbody>

                {sales.map((sale) => (

                    <tr key={sale.id}>

                        <td>#{sale.id}</td>

                        <td>
                            {new Date(sale.created_at).toLocaleString()}
                        </td>

                        <td>
                            {sale.items.length}
                        </td>

                        <td>
                            {Number(sale.total).toFixed(2)} €
                        </td>

                        <td>

                            <Button
                                fullWidth={false}
                                onClick={() => onView(sale)}
                            >
                                Ver
                            </Button>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    );

}