import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Department from "./pages/Department";
import User from "./pages/User";
import AdminMaster from "./pages/AdminMaster";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ flexGrow: 1, padding: "20px" }}>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/department" element={<Department />} />
            <Route path="/user" element={<User />} />
            <Route path="/admin" element={<AdminMaster />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;