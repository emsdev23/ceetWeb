import React from "react";
import "./About.css";
import aboutimg from "../../assets/Images/aboutmainimg.png";

function AboutUs() {
  return (
    <div>
      <div className="about">
        <div className="EScontent">
          <p className="heading en">About Us</p>
          <p className="description">
            The Centre for Excellence in Energy and Telecommunication (CEET) is
            a pioneering non-profit research and development organization backed
            by the prestigious Indian Institute of Technology (IIT) Madras. CEET
            is dedicated to advancing technology and innovation in the energy
            and telecommunication sectors, with a specific focus on the complete
            life cycle of battery subsystems. Its research and development
            initiatives encompass battery packs, motors and controllers,
            charging subsystems, and storage/grid batteries, making it a
            significant contributor to the sustainable energy ecosystem. By
            leveraging the academic and technical expertise of IIT Madras, CEET
            drives forward-thinking solutions that address global energy
            challenges while promoting efficiency and sustainability. The
            organization’s work is rooted in its commitment to fostering
            technological advancements that not only enhance energy efficiency
            but also pave the way for future-ready mobility solutions.
          </p>

          <div className="aboutcontent">
            <p className="heading en">Our Journey</p>
            <div className="recycling">
              <p className="description">
                The organization’s journey began in 1990 with The
                Telecommunications and Computer Networking Group (Tenet), which
                aimed to provide 200 million telephones and 50 million broadband
                connections, connecting every village to boost rural per capita
                GDP. It also focused on setting next-generation wireless
                standards, driving billion-dollar product companies, and
                delivering high-quality distance education to rural areas. In
                2010, the Telecom Centre of Excellence India (TCoE) was
                established in Public-Private Partnership (PPP) mode,
                exemplifying collaboration between the Government, Academia, and
                Industry for sustainable telecom growth. In 2012, Solar DC was
                launched to promote renewable energy through solar panels,
                focusing on scalable, self-sustaining solutions for societal
                challenges. By 2015, the Center for Battery Engineering and
                Electric Vehicles (CBEEV) emerged, unifying electric powertrain
                design under one roof and advancing cost reduction and
                efficiency. In 2021, the Centre for Excellence in Energy and
                Telecommunication (CEET) was founded, backed by IIT Madras,
                specializing in the complete lifecycle of battery subsystems and
                sustainable recycling solutions.
              </p>
              <div>
                <img src={aboutimg} className="aboutimg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
