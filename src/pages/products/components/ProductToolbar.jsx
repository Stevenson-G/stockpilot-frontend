import Input from "../../../components/forms/Input";
import Button from "../../../components/forms/Button";

export default function ProductToolbar({
    search,
    setSearch,
    onCreate
}) {
    return (
        <div className="product-toolbar">

            <div className="product-search">

                <Input
                    className="toolbar-input"
                    placeholder="Buscar producto..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {onCreate && (

                <Button
                    className="new-product-button"
                    onClick={onCreate}
                >
                    + Nuevo producto
                </Button>

            )}

        </div>
    );
}