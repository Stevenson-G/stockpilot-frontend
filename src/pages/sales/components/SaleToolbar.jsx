import Input from "../../../components/forms/Input";
import Button from "../../../components/forms/Button";

export default function SaleToolbar({
    search,
    setSearch,
    onCreate
}) {
    return (
        <div className="product-toolbar">

            <div className="product-search">

                <Input
                    className="toolbar-input"
                    placeholder="Buscar venta..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <Button
                className="new-product-button"
                onClick={onCreate}
            >
                + Nueva venta
            </Button>

        </div>
    );
}