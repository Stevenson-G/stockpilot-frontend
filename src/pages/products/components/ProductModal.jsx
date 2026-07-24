import Modal from "../../../components/common/Modal";
import ProductForm from "./ProductForm";

export default function ProductModal({
    isOpen,
    onClose,
    onSave,
    product,
}) {
    return (
        <Modal
            isOpen={isOpen}
            title={product ? "Editar producto" : "Nuevo producto"}
            onClose={onClose}
        >
            <ProductForm
                product={product}
                onSave={onSave}
                onCancel={onClose}
            />
        </Modal>
    );
}