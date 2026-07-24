import api from "./api";

export async function getCategories(page = 1, pageSize = 10, search = "") {
    const response = await api.get("/categories", {
        params: {
            page,
            page_size: pageSize,
            search,
        },
    });

    return response.data;
}

export async function createCategory(data) {
    const response = await api.post("/categories", data);

    return response.data;
}

export async function updateCategory(id, data) {
    const response = await api.put(`/categories/${id}`, data);

    return response.data;
}

export async function deleteCategory(id) {
    await api.delete(`/categories/${id}`);
}

export async function getCategoryOptions() {
    const response = await api.get("/categories/options");

    return response.data;
}