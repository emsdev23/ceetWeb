import React from "react";
import "./Circularity.css";
import circularity from "../../assets/Images/circularirymainimg.png";
import { Link } from "react-router-dom";
function Circularity() {
  return (
    <div>
      <div className="circulariry">
        <div className="EScontent">
          <p className="heading en">CIRCULARITY</p>
          <div className="circularcontent">
            <p className="description">
              Circularity is key to advancing renewable energy and achieving
              net-zero goals by promoting resource reuse, recycling, and
              re-purposing. This approach reduces waste, lowers emissions, and
              minimizes the need for new resource extraction. By integrating
              circularity, renewable energy systems become more sustainable and
              resource-efficient, contributing to environmental and economic
              resilience.
            </p>
            <img src={circularity} className="circularity" />
          </div>
          <div className="sitebutton">
            <Link to="/Recycling" className="link">
              More info
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Circularity;
