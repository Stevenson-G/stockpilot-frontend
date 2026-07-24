import { useEffect, useState } from "react";

import Input from "../../../components/forms/Input";
import Button from "../../../components/forms/Button";

import { getCategoryOptions } from "../../../services/categoryService";

export default function ProductForm({
    product,
    onSave,
    onCancel,
}) {

    const [categories, setCategories] = useState([]);

    const [formData, setFormData] = useState({
        category_id: "",
        name: "",
        description: "",
        price: "",
        stock: "",
        barcode: "",
    });

    useEffect(() => {
        loadCategories();
    }, []);

    useEffect(() => {

        if (product) {

            setFormData({
                category_id: product.category_id,
                name: product.name,
                description: product.description ?? "",
                price: product.price,
                stock: product.stock,
                barcode: product.barcode ?? "",
            });

        } else {

            setFormData({
                category_id: "",
                name: "",
                description: "",
                price: "",
                stock: "",
                barcode: "",
            });

        }

    }, [product]);

    async function loadCategories() {

        try {

            const data = await getCategoryOptions();

            setCategories(data);

        } catch (error) {

            console.error(error);

        }

    }

    function handleChange(e) {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

    }

    function handleSubmit(e) {

        e.preventDefault();

        onSave(formData);

    }

    return (

        <form onSubmit={handleSubmit}>

            <div className="input-group">

                <label>Categoría</label>

                <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                    required
                >
                    <option value="">
                        Selecciona una categoría
                    </option>

                    {categories.map(category => (
                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                        </option>
                    ))}
                </select>

            </div>

            <Input
                label="Nombre"
                name="name"
                value={formData.name}
                onChange={handleChange}
            />

            <Input
                label="Precio"
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleChange}
            />

            <Input
                label="Stock"
                name="stock"
                type="number"
                min="0"
                value={formData.stock}
                onChange={handleChange}
            />

            <Input
                label="Código de barras"
                name="barcode"
                value={formData.barcode}
                onChange={handleChange}
            />

            <div className="input-group">

                <label>Descripción</label>

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                />

            </div>

            <div className="form-buttons">

                <Button
                    type="button"
                    onClick={onCancel}
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                >
                    Guardar
                </Button>

            </div>

        </form>

    );

}