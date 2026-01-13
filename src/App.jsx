import { useState, useRef } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavItem from "./NavComponent/NavItem";
import Navbar from "./NavComponent/Navbar";
import Footer from "./Footer/Footer";
import HomePage from "./Pages/HomePage";
import Emobility from "./Pages/Emobility/Emobility";
import EnergyStorage from "./Pages/EnergyStorage/EnergyStorage";
import Analytics from "./Pages/Analytics/Analytics";
import Ems from "./Pages/EMS/Ems";
import Motors from "./Pages/Motors/Motors";
import Circularity from "./Pages/Circularity/Circularity";
import Recycling from "./Pages/Recycling/Recycling";
import AboutUs from "./Pages/AboutUs/AboutUs";
import People from "./Pages/People/People";

function App() {
  return (
    <>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/NetZero/mobility" element={<Emobility />} />
          <Route path="/NetZero/EnergyStorage" element={<EnergyStorage />} />
          <Route path="/NetZero/Analytics" element={<Analytics />} />
          <Route path="/EnergyEfficiency/EMS" element={<Ems />} />
          <Route
            path="/EnergyEfficiency/MotorsandControllers"
            element={<Motors />}
          />
          <Route path="/Circularity" element={<Circularity />} />
          <Route path="/Recycling" element={<Recycling />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/People" element={<People />} />
        </Routes>

        <Footer />
      </Router>

      {/* <div>
        <NavItem />
      </div> */}
    </>
  );
}

export default App;
