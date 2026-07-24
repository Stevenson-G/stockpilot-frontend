import "../../../styles/SaleModal.css";

import Button from "../../../components/forms/Button";

export default function SaleDetailModal({
    sale,
    onClose
}) {

    if (!sale) {

        return null;

    }

    return (

        <div className="modal-overlay">

            <div className="modal">

                <div className="modal-header">

                    <h2>Venta #{sale.id}</h2>

                    <button
                        className="modal-close"
                        onClick={onClose}
                    >
                        ✕
                    </button>

                </div>

                <div className="modal-body">

                    <p>

                        <strong>Fecha:</strong>{" "}
                        {new Date(sale.created_at).toLocaleString()}

                    </p>

                    <hr />

                    <h3>Productos</h3>

                    <table className="table">

                        <thead>

                            <tr>

                                <th>Producto</th>
                                <th>Cantidad</th>
                                <th>Precio</th>
                                <th>Subtotal</th>

                            </tr>

                        </thead>

                        <tbody>

                            {sale.items.map(item => (

                                <tr key={item.id}>

                                    <td>{item.product.name}</td>

                                    <td>{item.quantity}</td>

                                    <td>
                                        {Number(item.unit_price).toFixed(2)} €
                                    </td>

                                    <td>
                                        {Number(item.subtotal).toFixed(2)} €
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    <hr />

                    <h3>

                        Total: {Number(sale.total).toFixed(2)} €

                    </h3>

                    <Button
                        type="button"
                        onClick={onClose}
                    >
                        Cerrar
                    </Button>

                </div>

            </div>

        </div>

    );

}