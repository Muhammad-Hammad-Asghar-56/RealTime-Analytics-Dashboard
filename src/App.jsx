import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import WastePage from "./pages/WastePage";
import EVPage from "./pages/EVPage";
import Transaction from "./pages/Transaction";
import { useState } from "react";
import TrafficLight from "./pages/TrafficLight";
import Methodology from "./pages/Methodology";
import AuthWrapper from "./pages/AuthWrapper";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import { useSelector } from "react-redux";
import AddEVStation from "./pages/AddEVStation";
import GeoLocation from "./api/geoLocation";
import RechargeTruck from "./pages/RechargeTruck";

export default function App() {
  const [collapsed, setCollapsed] = useState(true);
  const { auth } = useSelector((state) => state.user);

  return (
    <Router>
      <div className="flex w-screen h-screen overflow-y-hidden">
        {/* Sidebar */}
        {auth != false && (
          <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        )}

        <div
          className={`flex w-full flex-col transition-all duration-300 ease-in-out`}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/Sign-Up" element={<SignUp />} />
            {/* <Route path="/" element={<WastePage />} />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/ev-station" element={<EVPage />} />
            <Route path="/traffic-sensor" element={<TrafficLight />} />
            <Route path="/blockchain-transaction" element={<Transaction />} /> */}
            <Route
              path="/"
              element={
                <AuthWrapper>
                  <WastePage />
                </AuthWrapper>
              }
            />
            <Route
              path="/methodology"
              element={
                <AuthWrapper>
                  <Methodology />
                </AuthWrapper>
              }
            />
            <Route
              path="/ev-station"
              element={
                <AuthWrapper>
                  <EVPage />
                </AuthWrapper>
              }
            />
            <Route
              path="/traffic-sensor"
              element={
                <AuthWrapper>
                  <TrafficLight />
                </AuthWrapper>
              }
            />
            <Route
              path="/blockchain-transaction"
              element={
                <AuthWrapper>
                  <Transaction />
                </AuthWrapper>
              }
            />

            <Route
              path="/add-station"
              element={
                <AuthWrapper>
                  <AddEVStation />
                </AuthWrapper>
              }
            />
            <Route
              path="/recharge/:evId"
              element={
                <AuthWrapper>
                  <RechargeTruck />
                </AuthWrapper>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
