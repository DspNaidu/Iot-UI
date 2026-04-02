import { useState } from "react";
import CommonTable from "../components/CommonTable";

export default function Department() {
    const [data, setData] = useState([
        { id: 1, code: "DEP1", desc: "Department 1" }
    ]);

    return (
        <CommonTable title="Department" data={data} setData={setData} />
    );
}