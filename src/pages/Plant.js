import { useState } from "react";
import CommonTable from "../components/CommonTable";
import FormModal from "../components/FormModal";

export default function Plant() {
    const [data, setData] = useState([
        { id: 1, code: "PL1", desc: "Plant 1" }
    ]);

    const [open, setOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const handleSave = (item) => {
        if (editData) {
            setData(data.map(d => d.id === editData.id ? item : d));
        } else {
            setData([...data, { ...item, id: Date.now() }]);
        }
    };

    return (
        <>
            <CommonTable title="Plant" data={data} setData={setData} />

            <FormModal
                open={open}
                handleClose={() => setOpen(false)}
                onSave={handleSave}
                editData={editData}
            />
        </>
    );
}