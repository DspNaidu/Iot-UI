import { Box, TextField, Button } from "@mui/material";

export default function Reports() {
    return (
        <Box sx={{ p: 2 }}>

            <h2>Reports</h2>

            {/* DATE FILTER */}
            <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                <TextField
                    type="date"
                    label="From Date"
                    InputLabelProps={{ shrink: true }}
                />

                <TextField
                    type="date"
                    label="To Date"
                    InputLabelProps={{ shrink: true }}
                />
            </Box>

            {/* DOWNLOAD BUTTONS */}
            <Box sx={{ display: "flex", gap: 2 }}>
                <Button variant="contained">Download Excel</Button>
                <Button variant="outlined">Download PDF</Button>
            </Box>

        </Box>
    );
}