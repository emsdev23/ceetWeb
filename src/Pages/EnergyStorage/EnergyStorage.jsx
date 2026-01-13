import React from "react";
import "./EnergyStorage.css";
import ESmainimg1 from "../../assets/Images/ESmainimg1.png";
import ESmainimg2 from "../../assets/Images/ESmainimg2.png";

function EnergyStorage() {
  return (
    <div>
      <div className="ES">
        <div className="EScontent">
          <p className="heading">ENERGY STORAGE</p>
          <div className="ESdetails">
            <p className="description">
              Large Battery Energy Storage Solution (BESS) is a grid storage
              battery system of capacity 840kWh, operational at the IIT Madras
              Research Park premises. Built using Lithium-ion batteries, this
              system aims to implement peak shaving when the electrical load
              (power demand) is the highest.
            </p>
            <div>
              <img src={ESmainimg1} className="esimg1" />
            </div>
          </div>
          <div className="ESdetails">
            <div>
              <img src={ESmainimg2} className="esimg2" />
            </div>
            <p className="description">
              Large Battery Energy Storage Solution (BESS) is a grid storage
              battery system of capacity 840kWh, operational at the IIT Madras
              Research Park premises. Built using Lithium-ion batteries, this
              system aims to implement peak shaving when the electrical load
              (power demand) is the highest.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnergyStorage;
