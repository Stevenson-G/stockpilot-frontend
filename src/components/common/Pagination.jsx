import "../../styles/pagination.css";

function Pagination({ page, pages, onPageChange }) {
    if (pages <= 1) return null;

    return (
        <div className="pagination">
            <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
            >
                Anterior
            </button>

            {Array.from({ length: pages }, (_, index) => (
                <button
                    key={index + 1}
                    className={page === index + 1 ? "active" : ""}
                    onClick={() => onPageChange(index + 1)}
                >
                    {index + 1}
                </button>
            ))}

            <button
                onClick={() => onPageChange(page + 1)}
                disabled={page === pages}
            >
                Siguiente
            </button>
        </div>
    );
}

export default Pagination;