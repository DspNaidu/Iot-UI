import {
    Dialog, DialogTitle, DialogContent,
    TextField, DialogActions, Button
} from "@mui/material";

import { useState, useEffect } from "react";

export default function FormModal({ open, handleClose, onSave, editData }) {

    const [form, setForm] = useState({ code: "", desc: "" });

    useEffect(() => {
        if (editData) setForm(editData);
    }, [editData]);

    const handleSubmit = () => {
        onSave(form);
        handleClose();
        setForm({ code: "", desc: "" });
    };

    return (
        <Dialog open={open} onClose={handleClose}>
            <DialogTitle>{editData ? "Edit" : "Add"} Record</DialogTitle>

            <DialogContent>
                <TextField
                    label="Code"
                    fullWidth
                    margin="dense"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                />

                <TextField
                    label="Description"
                    fullWidth
                    margin="dense"
                    value={form.desc}
                    onChange={(e) => setForm({ ...form, desc: e.target.value })}
                />
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button variant="contained" onClick={handleSubmit}>
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}