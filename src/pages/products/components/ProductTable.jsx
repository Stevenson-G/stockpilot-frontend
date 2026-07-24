import { FaEdit, FaTrash } from "react-icons/fa";

export default function ProductTable({
    products,
    onEdit,
    onDelete,
}) {
    if (products.length === 0) {
        return (
            <p>No hay productos registrados.</p>
        );
    }

    return (
        <table className="data-table">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    {(onEdit || onDelete) && (
                        <th>Acciones</th>
                    )}
                </tr>
            </thead>

            <tbody>
                {products.map((product) => (
                    <tr key={product.id}>
                        <td>{product.name}</td>

                        <td>{product.category.name}</td>

                        <td>
                            {Number(product.price).toFixed(2)} €
                        </td>

                        <td>{product.stock}</td>

                        {(onEdit || onDelete) && (

                            <td className="table-actions">

                                {onEdit && (

                                    <button
                                        onClick={() => onEdit(product)}
                                    >
                                        <FaEdit />
                                    </button>

                                )}

                                {onDelete && (

                                    <button
                                        onClick={() => onDelete(product)}
                                    >
                                        <FaTrash />
                                    </button>

                                )}

                            </td>

                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}