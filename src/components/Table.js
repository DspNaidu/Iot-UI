import { Table, TableHead, TableRow, TableCell, TableBody, Button } from "@mui/material";

export default function CustomTable({ data, onDelete }) {
    if (!data.length) return <p>No Data</p>;

    return (
        <Table>
            <TableHead>
                <TableRow>
                    {Object.keys(data[0]).map((key) => (
                        <TableCell key={key}>{key}</TableCell>
                    ))}
                    <TableCell>Action</TableCell>
                </TableRow>
            </TableHead>

            <TableBody>
                {data.map((row) => (
                    <TableRow key={row.id}>
                        {Object.values(row).map((val, i) => (
                            <TableCell key={i}>{val}</TableCell>
                        ))}
                        <TableCell>
                            <Button color="error" onClick={() => onDelete(row.id)}>Delete</Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}