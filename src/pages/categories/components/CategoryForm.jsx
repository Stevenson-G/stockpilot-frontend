import { useEffect, useState } from "react";

import Input from "../../../components/forms/Input";
import Button from "../../../components/forms/Button";

export default function CategoryForm({
    category,
    onSave,
    onCancel,
}) {

    const [formData, setFormData] = useState({
        name: "",
    });

    useEffect(() => {

        if (category) {

            setFormData({
                name: category.name,
            });

        } else {

            setFormData({
                name: "",
            });

        }

    }, [category]);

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

            <Input
                label="Nombre"
                name="name"
                value={formData.name}
                onChange={handleChange}
            />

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