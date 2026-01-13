import React from "react";
import "./Analytics.css";
import analyticsmainimg from "../../assets/Images/analyticsmainimg1.png";
import analyticsmainimg2 from "../../assets/Images/analyticsmainimg3.png";
import analyticsmainimg3 from "../../assets/Images/analyticsmainimg4.png";

function Analytics() {
  return (
    <div>
      <div>
        <div className="analytics">
          <div className="EScontent">
            <p className="ana heading">ANALYTICS</p>
            <div className="imgcenter">
              <img src={analyticsmainimg} className="anaimg1" />
            </div>
          </div>
        </div>

        <div className="analytics2">
          <div className="EScontent">
            <div className="analyticsdescription">
              <p className="description">
                Battery analytics play a crucial role in optimizing energy
                storage systems, enabling efficient use of renewable energy and
                supporting the transition to net-zero emissions. Furthermore,
                these analytics contribute towards sustainability by helping to
                extend battery life, minimize environmental impact, and promote
                recycling, ultimately supporting a circular economy in the
                energy storage industry.
              </p>
              <img src={analyticsmainimg3} className="anaimg3" />
            </div>
            <div className="imgcenter">
              <img src={analyticsmainimg2} className="anaimg3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
