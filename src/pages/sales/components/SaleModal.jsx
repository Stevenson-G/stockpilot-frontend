import "../../../styles/SaleModal.css";

import SaleForm from "./SaleForm";

export default function SaleModal({
    open,
    onClose,
    onCreated
}) {

    if (!open) {

        return null;

    }

    return (

        <div className="modal-overlay">

            <div className="modal">

                <div className="modal-header">

                    <h2>Nueva venta</h2>

                    <button
                        className="modal-close"
                        onClick={onClose}
                    >
                        ✕
                    </button>

                </div>

                <div className="modal-body">

                    <SaleForm
                        onClose={onClose}
                        onCreated={onCreated}
                    />

                </div>

            </div>

        </div>

    );

}