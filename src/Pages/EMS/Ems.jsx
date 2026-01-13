import React from "react";
import "./Ems.css";
import Emsimg from "../../assets/Images/ems.png";
import { Link } from "react-router-dom";

function Ems() {
  return (
    <div>
      <div>
        <div className="EScontent">
          <p className="heading en">Energy Management System</p>

          <div className="emscontent">
            <div>
              <img src={Emsimg} className="emsimg" />
            </div>
            <div>
              <p className="description">
                Efficiently managing demand and supply between available
                renewable and grid power sources along with utilizing
                appropriate storage systems is as important as implementing
                Renewable Energy. Deployment of an Integrated Energy Monitori ng
                and Management System (IEMMS) provides a gateway to achieve
                energy optimization of various energy sources.
              </p>
            </div>
          </div>
          <div className="sitebutton">
            <Link to="https://ems.tre100.in/" target="blank" className="link">
              visit site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ems;
