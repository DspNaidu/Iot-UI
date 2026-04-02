import { useState } from "react";
import CommonTable from "../components/CommonTable";
import FormModal from "../components/FormModal";

export default function Location() {
    const [data, setData] = useState([
        { id: 1, code: "LOC1", desc: "Location 1" }
    ]);

    return (
        <CommonTable title="Location" data={data} setData={setData} />
    );
}