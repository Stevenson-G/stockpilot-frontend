import { useEffect, useState } from "react";

import SaleToolbar from "./components/SaleToolbar";
import SaleTable from "./components/SaleTable";

import Pagination from "../../components/common/Pagination";

import SaleDetailModal from "./components/SaleDetailModal";

import {
    getSales,
} from "../../services/saleService";

import SaleModal from "./components/SaleModal";

export default function Sales() {

    const [sales, setSales] = useState([]);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [pages, setPages] = useState(0);

    const [loading, setLoading] = useState(true);

    const [showModal, setShowModal] = useState(false);

    const [selectedSale, setSelectedSale] = useState(null);

    async function loadSales() {

        try {

            const response = await getSales(
                page,
                10,
                search
            );

            setSales(response.items);
            setPages(response.pages);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadSales();

    }, [page, search]);

    function handleCreate() {

        setShowModal(true);

    }

    function handleCloseModal() {

        setShowModal(false);

    }

    function handleView(sale) {

        setSelectedSale(sale);

    }

    if (loading) {

        return <p>Cargando...</p>;

    }

    return (

        <div>

            <h1>Ventas</h1>

            <SaleToolbar
                search={search}
                setSearch={setSearch}
                onCreate={handleCreate}
            />

            <SaleTable
                sales={sales}
                onView={handleView}
            />

            <Pagination
                page={page}
                pages={pages}
                onPageChange={setPage}
            />

            <SaleModal
                open={showModal}
                onClose={() => setShowModal(false)}
                onCreated={loadSales}
            />

            <SaleDetailModal
                sale={selectedSale}
                onClose={() => setSelectedSale(null)}
            />

        </div>

    );

}