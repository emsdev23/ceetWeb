import React from "react";
import "./Emobility.css";
import emmainimg from "../../assets/Images/emmainimg1.png";
import emmainimg2 from "../../assets/Images/emmainimg2.png";
import emmainimg3 from "../../assets/Images/emmainimg3.png";
import emmainimg4 from "../../assets/Images/emmainimg4.png";

function Emobility() {
  return (
    <div>
      <div className="em1">
        <div className="content">
          <p className="heading">E-MOBILITY</p>
          <p className="description">
            E-mobility, which includes electric vehicles (EVs) and associated
            sub-systems, plays a crucial role in achieving net-zero emissions by
            replacing traditional fossil fuel-powered transportation. By
            transitioning to electric mobility, we can significantly reduce
            greenhouse gas emissions, improve air quality, and decrease
            dependency on non-renewable energy sources. The design and
            development of e-mobility battery packs focus on maximizing energy
            density, ensuring safety, and optimizing thermal management for
            efficient performance.
          </p>
        </div>
      </div>

      <div className="em2">
        <div className="emimg1">
          <img src={emmainimg} className="emimg1" />
        </div>
        <div className="emimg1">
          <img src={emmainimg2} className="emimg2" />
        </div>
      </div>
      <br />
      <br />
      <div className="em3">
        <div className="emimg1">
          <img src={emmainimg3} className="emimg3" />
        </div>
        <div className="emimg1 em3 empara">
          <p className="description">
            BMS (Battery Management System) design and development focuses on
            ensuring safe, efficient, and reliable operation of batteries by
            monitoring various battery operational parameters. UI dashboards are
            used for live monitoring via IoT technology.
          </p>
          <div>
            <img src={emmainimg4} className="emimg4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Emobility;
