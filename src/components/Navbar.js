import { AppBar, Toolbar, IconButton, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function Navbar({ toggleSidebar }) {
    return (
        <AppBar position="fixed" sx={{ background: "#020617" }}>
            <Toolbar>

                {/* HAMBURGER ICON */}
                <IconButton
                    edge="start"
                    color="inherit"
                    onClick={toggleSidebar}
                >
                    <MenuIcon />
                </IconButton>

                <Typography variant="h6" sx={{ ml: 2 }}>
                    IoT Admin
                </Typography>

            </Toolbar>
        </AppBar>
    );
}