import { useEffect, useState } from "react";

import CategoryToolbar from "./components/CategoryToolbar";
import CategoryTable from "./components/CategoryTable";

import Pagination from "../../components/common/Pagination";
import ConfirmDialog from "../../components/common/ConfirmDialog";

import CategoryModal from "./components/CategoryModal";

import { useAuth } from "../../context/AuthContext";

import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../../services/categoryService";

export default function Categories() {

    const [categories, setCategories] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(0);
    const [total, setTotal] = useState(0);
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);

    async function loadCategories() {

        try {

            const response = await getCategories(
                page,
                10,
                search
            );

            setCategories(response.items);
            setPages(response.pages);
            setTotal(response.total);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadCategories();

    }, [page, search]);

    function handleCreate() {

        setSelectedCategory(null);

        setModalOpen(true);

    }

    function handleEdit(category) {

        setSelectedCategory(category);

        setModalOpen(true);

    }

    function handleDelete(category) {

        setCategoryToDelete(category);

        setConfirmOpen(true);

    }

    function handleCloseModal() {

        setModalOpen(false);

        setSelectedCategory(null);

    }

    async function handleSave(formData) {

        try {

            if (selectedCategory) {

                await updateCategory(
                    selectedCategory.id,
                    formData
                );

            } else {

                await createCategory(formData);

            }

            handleCloseModal();

            loadCategories();

        } catch (error) {

            console.error(error);

        }

    }

    async function confirmDelete() {

        try {

            await deleteCategory(categoryToDelete.id);

            setConfirmOpen(false);

            setCategoryToDelete(null);

            loadCategories();

        } catch (error) {

            console.error(error);

        }

    }

    if (loading) {

        return <p>Cargando...</p>;

    }

    return (

        <div>

            <h1>Categorías</h1>

            <CategoryToolbar
                search={search}
                setSearch={setSearch}
                onCreate={
                    user?.role === "owner"
                        ? handleCreate
                        : undefined
                }
            />

            <CategoryTable
                categories={categories}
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

            <CategoryModal
                isOpen={modalOpen}
                onClose={handleCloseModal}
                category={selectedCategory}
                onSave={handleSave}
            />

            <ConfirmDialog
                isOpen={confirmOpen}
                title="Eliminar categoría"
                message={`¿Seguro que deseas eliminar "${categoryToDelete?.name}"?`}
                confirmText="Eliminar"
                cancelText="Cancelar"
                onConfirm={confirmDelete}
                onCancel={() => {
                    setConfirmOpen(false);
                    setCategoryToDelete(null);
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