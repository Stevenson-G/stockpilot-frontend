import { useEffect, useState } from "react";

import Input from "../forms/Input";

import { searchProducts } from "../../services/productService";

export default function ProductSearch({

    onSelect

}) {

    const [search, setSearch] = useState("");

    const [products, setProducts] = useState([]);

    useEffect(() => {

        async function loadProducts() {

            if (search.trim().length < 2) {

                setProducts([]);

                return;

            }

            try {

                const data = await searchProducts(search);

                setProducts(data);

            }

            catch (error) {

                console.error(error);

            }

        }

        loadProducts();

    }, [search]);

    return (

        <div>

            <Input
                placeholder="Buscar producto..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {

                products.map(product => (

                    <div
                        key={product.id}
                        onClick={() => onSelect(product)}
                    >

                        <strong>{product.name}</strong>

                        <br />

                        {Number(product.price).toFixed(2)} €

                        {" · "}

                        Stock: {product.stock}

                    </div>

                ))

            }

        </div>

    );

}