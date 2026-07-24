import { useEffect, useState } from "react";

import ProductToolbar from "./components/ProductToolbar";
import ProductTable from "./components/ProductTable";
import ProductModal from "./components/ProductModal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { deleteProduct } from "../../services/productService";
import Pagination from "../../components/common/Pagination";
import { useAuth } from "../../context/AuthContext";


import {
    getProducts,
    createProduct,
    updateProduct,
} from "../../services/productService";

export default function Products() {

    const [products, setProducts] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);
    const [pages, setPages] = useState(0);
    const [total, setTotal] = useState(0);
    const { user } = useAuth();

    console.log(user);

    async function loadProducts() {

        try {

            const response = await getProducts(
                page,
                10,
                search
            );

            setProducts(response.items);
            setPages(response.pages);
            setTotal(response.total);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadProducts();

    }, [page, search]);

    function handleDelete(product) {

        setProductToDelete(product);

        setConfirmOpen(true);

    }

    async function confirmDelete() {

        try {

            await deleteProduct(productToDelete.id);

            setConfirmOpen(false);

            setProductToDelete(null);

            loadProducts();

        } catch (error) {

            console.error(error);

        }

    }

    function handleCreate() {

    setSelectedProduct(null);

    setModalOpen(true);

    }

    function handleEdit(product) {

        setSelectedProduct(product);

        setModalOpen(true);

    }

    function handleCloseModal() {

        setModalOpen(false);

        setSelectedProduct(null);

    }

    async function handleSave(formData) {

        try {

            if (selectedProduct) {

                await updateProduct(
                    selectedProduct.id,
                    formData
                );

            } else {

                await createProduct(formData);

            }

            handleCloseModal();

            loadProducts();

        } catch (error) {

            console.error(error);

        }

    }

    if (loading) {

        return <p>Cargando...</p>;

    }

    return (

        <div>

            <h1>Productos</h1>

            <ProductToolbar
                search={search}
                setSearch={setSearch}
                onCreate={
                    user?.role === "owner"
                        ? handleCreate
                        : undefined
                }
            />

            <ProductTable
                products={products}
                onEdit={
                    user?.role === "owner"
                        ? handleEdit
                        : undefined
                }
                onDelete={
                    user?.role === "owner"
                        ? handleDelete
                        : undefined
                }
            />

            <ProductModal
                isOpen={modalOpen}
                onClose={handleCloseModal}
                product={selectedProduct}
                onSave={handleSave}
            />

            <ConfirmDialog
                isOpen={confirmOpen}
                title="Eliminar producto"
                message={`¿Seguro que deseas eliminar "${productToDelete?.name}"?`}
                confirmText="Eliminar"
                cancelText="Cancelar"
                onConfirm={confirmDelete}
                onCancel={() => {
                    setConfirmOpen(false);
                    setProductToDelete(null);
                }}
            />
            <Pagination
                page={page}
                pages={pages}
                onPageChange={setPage}
            />

        </div>

    );

}