import React from "react";
import "./pages.css";
import netzero from "../assets/Images/NetZeroIcon.png";
import circularity from "../assets/Images/CircularityIcon.png";
import Energy from "../assets/Images/EnergyEfficiencyIcon.png";

function HomePage() {
  return (
    <div>
      <div className="home">
        <div className="content">
          <p className="heading">Centre For Excellence in Energy and</p>
          <p className="heading">Telecommunication</p>
          <p className="description">
            Centre for Excellence in Energy and Telecommunication (CEET),
            promoted by IIT Madras is a non-profit R&D society registered under
            the Tamil Nadu Societies Act (#384/2008). CEET undertakes research
            and development initiatives across multiple disciplines within the
            sustainability sector. CEET specializes in the development of
            Electric Vehicles and their subsystems, including batteries, motors
            and controllers, and chargers, along with the monitoring and
            analysis of these systems. It also works on drones and their
            subsystems, renewable energy systems for decentralized power
            solutions, and energy management in commercial and office complexes,
            transitioning them to renewable energy sources. Additionally, it is
            involved in the recycling of Li-ion batteries to support a circular
            economy.
          </p>

          <div className="images">
            <img src={netzero} className="homeimage" />
          </div>

          <div className="imagedown">
            <img src={Energy} className="homeimage" />
            <img src={circularity} className="homeimage" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
