import {
    Table, TableHead, TableRow, TableCell,
    TableBody, IconButton, Paper, Box, Button,
    TextField, TablePagination
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useState } from "react";
import FormModal from "./FormModal";

// 👉 install these:
// npm install xlsx jspdf jspdf-autotable
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function CommonTable({ title, data, setData }) {

    const [open, setOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    // 🔍 FILTER DATA
    const filteredData = data.filter(
        (row) =>
            row.code.toLowerCase().includes(search.toLowerCase()) ||
            row.desc.toLowerCase().includes(search.toLowerCase())
    );

    // 📄 PAGINATED DATA
    const paginatedData = filteredData.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    // DELETE
    const handleDelete = (id) => {
        setData(data.filter((row) => row.id !== id));
    };

    // ADD
    const handleAdd = () => {
        setEditData(null);
        setOpen(true);
    };

    // EDIT
    const handleEdit = (row) => {
        setEditData(row);
        setOpen(true);
    };

    // SAVE
    const handleSave = (item) => {
        if (editData) {
            setData(
                data.map((d) =>
                    d.id === editData.id ? { ...item, id: editData.id } : d
                )
            );
        } else {
            setData([...data, { ...item, id: Date.now() }]);
        }
    };

    // 📥 EXPORT EXCEL
    const exportExcel = () => {
        const ws = XLSX.utils.json_to_sheet(filteredData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Data");
        XLSX.writeFile(wb, `${title}.xlsx`);
    };

    // 📥 EXPORT PDF
    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text(title, 14, 10);

        const tableData = filteredData.map((row) => [
            row.code,
            row.desc
        ]);

        doc.autoTable({
            head: [["Code", "Description"]],
            body: tableData,
        });

        doc.save(`${title}.pdf`);
    };

    return (
        <>
            <Paper sx={{ p: 2, background: "#1e293b", color: "#fff" }}>

                {/* TOP BAR */}
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>

                    <h3>{title}</h3>

                    <Box sx={{ display: "flex", gap: 1 }}>
                        <Button variant="contained" onClick={handleAdd}>
                            Add
                        </Button>

                        <Button variant="outlined" onClick={exportExcel}>
                            Excel
                        </Button>

                        <Button variant="outlined" onClick={exportPDF}>
                            PDF
                        </Button>
                    </Box>
                </Box>

                {/* SEARCH */}
                <Box sx={{ mb: 2 }}>
                    <TextField
                        size="small"
                        placeholder="Search..."
                        fullWidth
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </Box>

                {/* TABLE */}
                <Table>
                    <TableHead sx={{ background: "#0ea5e9" }}>
                        <TableRow>
                            <TableCell sx={{ color: "#000" }}>Code</TableCell>
                            <TableCell sx={{ color: "#000" }}>Description</TableCell>
                            <TableCell sx={{ color: "#000" }}>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {paginatedData.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell>{row.code}</TableCell>
                                <TableCell>{row.desc}</TableCell>

                                <TableCell>
                                    <IconButton onClick={() => handleEdit(row)} sx={{ color: "#38bdf8" }}>
                                        <EditIcon />
                                    </IconButton>

                                    <IconButton onClick={() => handleDelete(row.id)} sx={{ color: "#ef4444" }}>
                                        <DeleteIcon />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                {/* PAGINATION */}
                <TablePagination
                    component="div"
                    count={filteredData.length}
                    page={page}
                    onPageChange={(e, newPage) => setPage(newPage)}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={(e) => {
                        setRowsPerPage(parseInt(e.target.value, 10));
                        setPage(0);
                    }}
                    sx={{ color: "#fff" }}
                />

            </Paper>

            {/* MODAL */}
            <FormModal
                open={open}
                handleClose={() => setOpen(false)}
                onSave={handleSave}
                editData={editData}
            />
        </>
    );
}