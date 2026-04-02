import {
    Box, Typography, Select, MenuItem,
    Table, TableHead, TableRow, TableCell,
    TableBody, Checkbox, Button
} from "@mui/material";

import { useState } from "react";

export default function UserAuth() {

    const [user, setUser] = useState("");
    const [role, setRole] = useState("");

    const modules = [
        "Plant",
        "Location",
        "Department",
        "Reports"
    ];

    const actions = ["View", "Create", "Edit", "Delete"];

    const [permissions, setPermissions] = useState({});

    const handleCheck = (module, action) => {
        const key = `${module}_${action}`;
        setPermissions({
            ...permissions,
            [key]: !permissions[key]
        });
    };

    const handleSave = () => {
        console.log("Saved Data:", { user, role, permissions });
        alert("Permissions Saved");
    };

    return (
        <Box sx={{ p: 2, color: "#fff" }}>

            <Typography variant="h5" sx={{ mb: 2 }}>
                User Authorization
            </Typography>

            {/* USER + ROLE */}
            <Box sx={{ display: "flex", gap: 2, mb: 3 }}>

                <Select
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    displayEmpty
                    sx={{ background: "#0a0a0a", minWidth: 200 }}
                >
                    <MenuItem value="">Select User</MenuItem>
                    <MenuItem value="admin">Admin</MenuItem>
                    <MenuItem value="operator">Operator</MenuItem>
                </Select>

                <Select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    displayEmpty
                    sx={{ background: "#0e0d0d", minWidth: 200 }}
                >
                    <MenuItem value="">Select Role</MenuItem>
                    <MenuItem value="ADMIN">Admin</MenuItem>
                    <MenuItem value="USER">User</MenuItem>
                </Select>

            </Box>

            {/* PERMISSION TABLE */}
            <Table sx={{ background: "#1e293b" }}>
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ color: "#38bdf8" }}>Module</TableCell>
                        {actions.map((a) => (
                            <TableCell key={a} sx={{ color: "#38bdf8" }}>
                                {a}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>

                <TableBody>
                    {modules.map((module) => (
                        <TableRow key={module}>
                            <TableCell sx={{ color: "#fff" }}>{module}</TableCell>

                            {actions.map((action) => {
                                const key = `${module}_${action}`;

                                return (
                                    <TableCell key={key}>
                                        <Checkbox
                                            checked={permissions[key] || false}
                                            onChange={() => handleCheck(module, action)}
                                            sx={{ color: "#38bdf8" }}
                                        />
                                    </TableCell>
                                );
                            })}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* SAVE BUTTON */}
            <Box sx={{ mt: 3 }}>
                <Button
                    variant="contained"
                    onClick={handleSave}
                    sx={{ background: "#38bdf8", color: "#000" }}
                >
                    Save Permissions
                </Button>
            </Box>

        </Box>
    );
}