import api from "./api";

export async function getSales(
    page = 1,
    pageSize = 10,
    search = ""
) {
    const response = await api.get("/sales", {
        params: {
            page,
            page_size: pageSize,
            search: search || undefined,
        },
    });

    return response.data;
}

export async function getSale(id) {
    const response = await api.get(`/sales/${id}`);

    return response.data;
}

export async function createSale(data) {
    const response = await api.post("/sales", data);

    return response.data;
}