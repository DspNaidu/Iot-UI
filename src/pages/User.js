import { useState } from "react";
import CustomTable from "../components/Table";
import { TextField, Button } from "@mui/material";

export default function User() {
    const [data, setData] = useState([
        { id: 1, name: "Admin", role: "Admin" }
    ]);

    const [name, setName] = useState("");

    const addUser = () => {
        setData([...data, { id: Date.now(), name, role: "User" }]);
        setName("");
    };

    const deleteUser = (id) => {
        setData(data.filter((d) => d.id !== id));
    };

    return (
        <div>
            <h2>User Master</h2>

            <TextField
                label="User Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <Button variant="contained" onClick={addUser}>
                Add User
            </Button>

            <CustomTable data={data} onDelete={deleteUser} />
        </div>
    );
}