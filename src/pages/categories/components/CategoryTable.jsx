import { FaEdit, FaTrash } from "react-icons/fa";

export default function CategoryTable({
    categories,
    search,
    setSearch,
    onEdit,
    onDelete,
}) {
    return (
        <>

            {categories.length === 0 ? (
                <p>No hay categorías registradas.</p>
            ) : (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            {(onEdit || onDelete) && (
                                <th>Acciones</th>
                            )}
                        </tr>
                    </thead>

                    <tbody>
                        {categories.map((category) => (
                            <tr key={category.id}>

                                <td>{category.name}</td>

                                {(onEdit || onDelete) && (

                                    <td className="table-actions">

                                        {onEdit && (
                                            <button
                                                onClick={() => onEdit(category)}
                                            >
                                                <FaEdit />
                                            </button>
                                        )}

                                        {onDelete && (
                                            <button
                                                onClick={() => onDelete(category)}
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
            )}

        </>
    );
}