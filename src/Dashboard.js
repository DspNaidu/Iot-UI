import { Link } from "react-router-dom";

export default function Dashboard() {
    return (
        <div style={{ display: "flex" }}>

            <div style={{ width: "250px", background: "#1e293b", color: "white", height: "100vh" }}>
                <h2 style={{ padding: "10px" }}>IoT Admin</h2>

                <ul>
                    <li><Link to="/companies">Company Master</Link></li>
                    <li><Link to="/departments">Departments</Link></li>
                    <li><Link to="/users">Users</Link></li>
                </ul>
            </div>

            <div style={{ padding: "20px" }}>
                <h1>Dashboard</h1>
            </div>

        </div>
    );
}