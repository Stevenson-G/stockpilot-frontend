import Modal from "../../../components/common/Modal";
import CategoryForm from "./CategoryForm";

export default function CategoryModal({
    isOpen,
    onClose,
    onSave,
    category,
}) {
    return (
        <Modal
            isOpen={isOpen}
            title={category ? "Editar categoría" : "Nueva categoría"}
            onClose={onClose}
        >
            <CategoryForm
                category={category}
                onSave={onSave}
                onCancel={onClose}
            />
        </Modal>
    );
}