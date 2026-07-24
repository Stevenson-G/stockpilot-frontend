import api from "./api";

export async function getProducts(
    page = 1,
    pageSize = 10,
    search = ""
) {

    const response = await api.get("/products", {

        params: {

            page,

            page_size: pageSize,

            search

        }

    });

    return response.data;

}

export async function getProduct(id) {

    const response = await api.get(`/products/${id}`);

    return response.data;

}

export async function createProduct(product) {

    const response = await api.post("/products", product);

    return response.data;

}

export async function updateProduct(id, product) {

    const response = await api.put(
        `/products/${id}`,
        product
    );

    return response.data;

}

export async function deleteProduct(id) {

    await api.delete(`/products/${id}`);

}

export async function searchProducts(search) {

    const response = await api.get("/products", {

        params: {

            page: 1,
            page_size: 10,
            search

        }

    });

    return response.data.items;

}