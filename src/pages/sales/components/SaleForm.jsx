import { useState } from "react";

import Button from "../../../components/forms/Button";
import ProductSearch from "../../../components/common/ProductSearch";

import { createSale } from "../../../services/saleService";

export default function SaleForm({
    onClose,
    onCreated
}) {

    const [items, setItems] = useState([]);

    function handleAddProduct(product) {

        const exists = items.find(item => item.id === product.id);

        if (exists) {

            setItems(items.map(item =>
                item.id === product.id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            ));

            return;

        }

        setItems([
            ...items,
            {
                ...product,
                quantity: 1
            }
        ]);

    }

    function handleQuantityChange(productId, quantity) {

        if (quantity < 1) return;

        setItems(items.map(item =>
            item.id === productId
                ? { ...item, quantity }
                : item
        ));

    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (items.length === 0) {

            alert("Añade al menos un producto.");

            return;

        }

        try {

            await createSale({

                items: items.map(item => ({

                    product_id: item.id,
                    quantity: item.quantity

                }))

            });

            if (onCreated) {

                await onCreated();

            }

            onClose();

        } catch (error) {

            console.error(error);

            alert("Error al crear la venta.");

        }

    }

    return (

        <form
            className="sale-form"
            onSubmit={handleSubmit}
        >

            <ProductSearch
                onSelect={handleAddProduct}
            />

            <hr />

            <h3>Productos añadidos</h3>

            {
                items.length === 0
                ? (
                    <p>No hay productos añadidos.</p>
                )
                : (
                    items.map(item => (

                        <div
                            key={item.id}
                            className="sale-item"
                        >

                            <div>

                                <strong>
                                    {item.name}
                                </strong>

                                <div className="quantity-control">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleQuantityChange(item.id, item.quantity - 1)
                                        }
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleQuantityChange(item.id, item.quantity + 1)
                                        }
                                    >
                                        +
                                    </button>

                                </div>

                                <p>
                                    Precio: {Number(item.price).toFixed(2)} €
                                </p>

                            </div>

                        </div>

                    ))
                )
            }

            <div className="sale-actions">

                <Button
                    type="button"
                    onClick={onClose}
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                >
                    Guardar venta
                </Button>

            </div>

        </form>

    );

}