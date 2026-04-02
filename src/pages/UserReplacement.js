import {
    Box, Typography, Paper, Table, TableHead,
    TableRow, TableCell, TableBody, Button,
    Dialog, DialogTitle, DialogContent,
    DialogActions, TextField, Select, MenuItem
} from "@mui/material";

import { useState } from "react";

export default function UserReplacement() {

    const [data, setData] = useState([
        {
            id: 1,
            fromUser: "Operator A",
            toUser: "Operator B",
            fromDate: "2026-03-01",
            toDate: "2026-03-05"
        }
    ]);

    const [open, setOpen] = useState(false);

    const [form, setForm] = useState({
        fromUser: "",
        toUser: "",
        fromDate: "",
        toDate: ""
    });

    const handleSave = () => {
        setData([
            ...data,
            { ...form, id: Date.now() }
        ]);
        setOpen(false);
        setForm({
            fromUser: "",
            toUser: "",
            fromDate: "",
            toDate: ""
        });
    };

    const handleDelete = (id) => {
        setData(data.filter(d => d.id !== id));
    };

    return (
        <Box sx={{ p: 2, color: "#fff" }}>

            <Typography variant="h5" sx={{ mb: 2 }}>
                User Replacement
            </Typography>

            {/* ADD BUTTON */}
            <Button
                variant="contained"
                onClick={() => setOpen(true)}
                sx={{ mb: 2 }}
            >
                Add Replacement
            </Button>

            {/* TABLE */}
            <Paper sx={{ background: "#1e293b", p: 2 }}>

                <Table>
                    <TableHead sx={{ background: "#0ea5e9" }}>
                        <TableRow>
                            <TableCell>From User</TableCell>
                            <TableCell>To User</TableCell>
                            <TableCell>From Date</TableCell>
                            <TableCell>To Date</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {data.map(row => (
                            <TableRow key={row.id}>
                                <TableCell sx={{ color: "#fff" }}>{row.fromUser}</TableCell>
                                <TableCell sx={{ color: "#fff" }}>{row.toUser}</TableCell>
                                <TableCell sx={{ color: "#fff" }}>{row.fromDate}</TableCell>
                                <TableCell sx={{ color: "#fff" }}>{row.toDate}</TableCell>

                                <TableCell>
                                    <Button
                                        color="error"
                                        onClick={() => handleDelete(row.id)}
                                    >
                                        Delete
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

            </Paper>

            {/* POPUP FORM */}
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Add Replacement</DialogTitle>

                <DialogContent>

                    <Select
                        fullWidth
                        value={form.fromUser}
                        onChange={(e) =>
                            setForm({ ...form, fromUser: e.target.value })
                        }
                        displayEmpty
                        sx={{ mt: 2 }}
                    >
                        <MenuItem value="">Select From User</MenuItem>
                        <MenuItem value="Operator A">Operator A</MenuItem>
                        <MenuItem value="Operator B">Operator B</MenuItem>
                    </Select>

                    <Select
                        fullWidth
                        value={form.toUser}
                        onChange={(e) =>
                            setForm({ ...form, toUser: e.target.value })
                        }
                        displayEmpty
                        sx={{ mt: 2 }}
                    >
                        <MenuItem value="">Select To User</MenuItem>
                        <MenuItem value="Operator A">Operator A</MenuItem>
                        <MenuItem value="Operator B">Operator B</MenuItem>
                    </Select>

                    <TextField
                        type="date"
                        fullWidth
                        sx={{ mt: 2 }}
                        value={form.fromDate}
                        onChange={(e) =>
                            setForm({ ...form, fromDate: e.target.value })
                        }
                    />

                    <TextField
                        type="date"
                        fullWidth
                        sx={{ mt: 2 }}
                        value={form.toDate}
                        onChange={(e) =>
                            setForm({ ...form, toDate: e.target.value })
                        }
                    />

                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSave}>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>

        </Box>
    );
}