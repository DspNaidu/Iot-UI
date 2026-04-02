import { useState } from "react";
import { Tabs, Tab, Box } from "@mui/material";

import Plant from "./Plant";
import Location from "./Location";
import Department from "./Department";

export default function MasterData() {
    const [tab, setTab] = useState(0);

    return (
        <Box>
            <Tabs
                value={tab}
                onChange={(e, v) => setTab(v)}
                sx={{ px: 2 }}
            >
                <Tab label="Plant" />
                <Tab label="Location" />
                <Tab label="Department" />
            </Tabs>

            <Box sx={{ p: 2 }}>
                {tab === 0 && <Plant />}
                {tab === 1 && <Location />}
                {tab === 2 && <Department />}
            </Box>
        </Box>
    );
}