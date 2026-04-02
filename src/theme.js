import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",
        primary: { main: "#00e5ff" },
        background: { default: "#0f172a", paper: "#1e293b" },
    },
    typography: {
        fontFamily: "Roboto, sans-serif",
    },
});

export default theme;