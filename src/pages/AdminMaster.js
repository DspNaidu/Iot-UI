import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";

import MasterData from "./MasterData";
import Reports from "./Reports";
import UserAuth from "./UserAuth";
import UserReplacement from "./UserReplacement";

export default function AdminMaster() {

    const [menu, setMenu] = useState("master");

    return (
        <Box
            sx={{
                background: "#0f172a",
                minHeight: "100vh",
                color: "#fff",
                p: 2
            }}
        >

            {/* HEADER */}
            <Typography
                variant="h4"
                sx={{ mb: 2, color: "#38bdf8", fontWeight: "bold" }}
            >
                Admin Settings
            </Typography>

            {/* MENU */}
            <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>

                <Button
                    variant={menu === "master" ? "contained" : "outlined"}
                    onClick={() => setMenu("master")}
                    sx={{
                        background: menu === "master" ? "#38bdf8" : "transparent",
                        color: menu === "master" ? "#000" : "#38bdf8",
                        borderColor: "#38bdf8"
                    }}
                >
                    Master Data
                </Button>

                <Button
                    variant={menu === "reports" ? "contained" : "outlined"}
                    onClick={() => setMenu("reports")}
                    sx={{
                        background: menu === "reports" ? "#38bdf8" : "transparent",
                        color: menu === "reports" ? "#000" : "#38bdf8",
                        borderColor: "#38bdf8"
                    }}
                >
                    Reports
                </Button>

                <Button
                    variant={menu === "auth" ? "contained" : "outlined"}
                    onClick={() => setMenu("auth")}
                    sx={{
                        background: menu === "auth" ? "#38bdf8" : "transparent",
                        color: menu === "auth" ? "#000" : "#38bdf8",
                        borderColor: "#38bdf8"
                    }}
                >
                    User Authorization
                </Button>

                <Button
                    variant={menu === "replacement" ? "contained" : "outlined"}
                    onClick={() => setMenu("replacement")}
                    sx={{
                        background: menu === "replacement" ? "#38bdf8" : "transparent",
                        color: menu === "replacement" ? "#000" : "#38bdf8",
                        borderColor: "#38bdf8"
                    }}
                >
                    User Replacement
                </Button>

            </Box>

            {/* CONTENT */}
            <Box
                sx={{
                    background: "#020617",
                    borderRadius: 2,
                    p: 2,
                    minHeight: "70vh"
                }}
            >
                {menu === "master" && <MasterData />}
                {menu === "reports" && <Reports />}
                {menu === "auth" && <UserAuth />}
                {menu === "replacement" && <UserReplacement />}
            </Box>

        </Box>
    );
}