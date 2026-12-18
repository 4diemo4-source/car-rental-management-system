
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Vehicles from "./pages/Vehicles";

import "./App.css";

function App() {
    return (
        <div className="app-container">

            <Sidebar />

            <main className="main-content">

                <Header />

                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/customers" element={<Customers />} />
                    <Route path="/vehicles" element={<Vehicles />} />
                </Routes>

            </main>

        </div>
    );
}

export default App;
