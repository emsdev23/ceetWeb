import React from "react";
import "./Recycling.css";
import recyclingimg1 from "../../assets/Images/recycleimg1.png";
import recyclingimg2 from "../../assets/Images/recycleimg2.png";
import recyclingimg3 from "../../assets/Images/recycleimg3.png";
function Recycling() {
  return (
    <div>
      <div>
        <div className="EScontent">
          <p className="heading en">Lithium-ion Battery Recycling</p>
          <div className="recycling">
            <div>
              <img src={recyclingimg1} className="reimg1" />
            </div>
            <p className="description">
              Lithium-ion battery recycling is crucial for achieving net-zero
              emissions and sustainability, particularly with the rise of
              electric vehicles (EVs) and renewable energy storage. Recycling
              recovers valuable materials like lithium, cobalt, and nickel,
              reducing the environmental impact of mining and preventing harmful
              chemicals from contaminating the environment.
            </p>
          </div>

          <div className="recycling">
            <div>
              <p className="description">
                Lithium-ion battery recycling is crucial for achieving net-zero
                emissions and sustainability, particularly with the rise of
                electric vehicles (EVs) and renewable energy storage. Recycling
                recovers valuable materials like lithium, cobalt, and nickel,
                reducing the environmental impact of mining and preventing
                harmful chemicals from contaminating the environment.
              </p>
            </div>

            <div>
              <img src={recyclingimg2} className="reimg2" />
            </div>
          </div>

          <div className="recycling">
            <div>
              <img src={recyclingimg3} className="reimg3" />
            </div>
            <div>
              <p className="recy">Solar Panel Recycling</p>
              <p className="description">
                Lithium-ion battery recycling is crucial for achieving net-zero
                emissions and sustainability, particularly with the rise of
                electric vehicles (EVs) and renewable energy storage. Recycling
                recovers valuable materials like lithium, cobalt, and nickel,
                reducing the environmental impact of mining and preventing
                harmful chemicals from contaminating the environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recycling;
