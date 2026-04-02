import { Grid, Paper, Typography } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
    { time: "10:00", energy: 40 },
    { time: "11:00", energy: 65 },
    { time: "12:00", energy: 30 },
    { time: "13:00", energy: 80 },
];

export default function Dashboard() {
    return (
        <div>
            <Typography variant="h5" gutterBottom>
                SCADA Dashboard
            </Typography>

            {/* KPI CARDS */}
            <Grid container spacing={2}>
                <Grid item xs={4}>
                    <Paper sx={{ p: 2, background: "#1e293b" }}>
                        <Typography>Total Energy</Typography>
                        <Typography variant="h4" color="#00e5ff">450 kWh</Typography>
                    </Paper>
                </Grid>

                <Grid item xs={4}>
                    <Paper sx={{ p: 2, background: "#1e293b" }}>
                        <Typography>Active Devices</Typography>
                        <Typography variant="h4" color="#4caf50">12</Typography>
                    </Paper>
                </Grid>

                <Grid item xs={4}>
                    <Paper sx={{ p: 2, background: "#1e293b" }}>
                        <Typography>Alerts</Typography>
                        <Typography variant="h4" color="#f44336">3</Typography>
                    </Paper>
                </Grid>
            </Grid>

            {/* CHART */}
            <Paper sx={{ mt: 3, p: 2 }}>
                <Typography>Energy Consumption</Typography>

                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data}>
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="energy" stroke="#00e5ff" />
                    </LineChart>
                </ResponsiveContainer>
            </Paper>
        </div>
    );
}