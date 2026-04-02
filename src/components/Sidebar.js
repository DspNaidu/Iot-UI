import {
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Toolbar,
    ListItemIcon
} from "@mui/material";

import {
    Dashboard,
    Settings
} from "@mui/icons-material";

import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 250,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: 250,
                    backgroundColor: "#020617",
                    color: "#fff",
                    borderRight: "1px solid #1e293b"
                }
            }}
        >
            <Toolbar />

            <List>

                {/* DASHBOARD */}
                <ListItemButton
                    component={Link}
                    to="/dashboard"
                    sx={{
                        background: isActive("/dashboard") ? "#1e293b" : "transparent",
                        "&:hover": { background: "#1e293b" }
                    }}
                >
                    <ListItemIcon sx={{ color: "#38bdf8" }}>
                        <Dashboard />
                    </ListItemIcon>
                    <ListItemText primary="Dashboard" />
                </ListItemButton>

                {/* ADMIN */}
                <ListItemButton
                    component={Link}
                    to="/admin"
                    sx={{
                        background: isActive("/admin") ? "#1e293b" : "transparent",
                        "&:hover": { background: "#1e293b" }
                    }}
                >
                    <ListItemIcon sx={{ color: "#38bdf8" }}>
                        <Settings />
                    </ListItemIcon>
                    <ListItemText primary="Admin" />
                </ListItemButton>

            </List>
        </Drawer>
    );
}