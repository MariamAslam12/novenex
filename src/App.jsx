import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// components
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Order from "./components/Order";
import Analytics from "./components/Analytics";
import Notifications from "./components/Notifications";
import Settings from "./components/Settings";

const App = () => {

  return (
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/order" element={<Order />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/notification" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
      <Sidebar/>
    </Router>
  );
};

export default App;
