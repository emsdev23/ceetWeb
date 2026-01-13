import React from "react";
import Motorcontrollers from "../../assets/Images/motors.png";
import "./Motors.css";

function Motors() {
  return (
    <div>
      <div className="motor">
        <div className="EScontent">
          <p className="heading en">Motors And Controllers</p>

          <div className="emscontent">
            <div>
              <p className="description">
                Motors and controllers are key components in optimizing system
                performance, ensuring precise control over motion and energy
                consumption. The design and integration of efficient controllers
                enable motors to operate at their peak performance, reducing
                energy waste. Effective motor-controller systems can enhance the
                longevity and reliability of machinery while minimizing
                environmental impact.
              </p>
            </div>
            <div>
              <img src={Motorcontrollers} className="emsimg" />
            </div>
          </div>
          <p className="description">
            In the pursuit of net-zero and sustainability, the design of motors
            and controllers is essential for improving energy efficiency across
            industries.
          </p>
          <br />
          <p className="heading en">Recent Updates</p>
          <div className="recentupdate">
            <p className="heading ru">
              Physics-Informed Models for Motor Design Optimization
            </p>
            <p className="description">
              An AI-driven approach to predict and control air gap flux in
              electro-mechanical systems, specifically Internal Permanent Magnet
              Synchronous Motors (IPMSM).
            </p>
            <a
              href="https://supportvectors.ai/corporate-portal/case-study-air-gap-flux/"
              target="blank"
              className="Link"
            >
              More Info
            </a>
          </div>
          <div className="recentupdate">
            <p className="heading ru">Motor Mojo</p>
            <p className="description">
              Hassle free way to aid in the decision-making process of choosing
              a motor. Motor Selection is simplified into a plug-and-play user
              interface.
            </p>
          </div>
          <div className="recentupdate">
            <p className="heading ru">Axial Flux Industrial Motors</p>
            <p className="description">
              Power Metallurgy, 30kW Axial Flux Motors for Escalators, PCB
              Stator and Axial Flux Motors for drones.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Motors;
