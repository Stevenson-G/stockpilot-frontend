import api from "./api";

export async function getDashboard() {

    const response = await api.get("/dashboard");

    return response.data;

}

export async function getSummary() {

    const response = await api.get("/statistics/summary");

    return response.data;

}

export async function getLast7DaysSales() {

    const response = await api.get("/statistics/sales/last-7-days");

    return response.data;

}

export async function getTopProducts() {

    const response = await api.get("/statistics/top-products");

    return response.data;

}

export async function getTopCategories() {

    const response = await api.get("/statistics/top-categories");

    return response.data;

}

export async function getMonthlyRevenue() {

    const response = await api.get("/statistics/revenue/monthly");

    return response.data;

}