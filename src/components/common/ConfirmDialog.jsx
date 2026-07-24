import Modal from "./Modal";
import Button from "../forms/Button";

export default function ConfirmDialog({
    isOpen,
    title = "Confirmar",
    message,
    confirmText = "Eliminar",
    cancelText = "Cancelar",
    onConfirm,
    onCancel,
}) {
    return (
        <Modal
            isOpen={isOpen}
            title={title}
            onClose={onCancel}
        >
            <p>{message}</p>

            <div className="form-buttons">

                <Button
                    type="button"
                    onClick={onCancel}
                >
                    {cancelText}
                </Button>

                <Button
                    type="button"
                    onClick={onConfirm}
                >
                    {confirmText}
                </Button>

            </div>

        </Modal>
    );
}