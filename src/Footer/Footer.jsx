import React from "react";
import "./Footer.css";
import { IoIosMailUnread } from "react-icons/io";
import { MdOutlinePhoneCallback } from "react-icons/md";
import { IoLocation } from "react-icons/io5";

function Footer() {
  return (
    <div className="footer">
      <div class="footerContent">
        <div>
          <p className="footerhead">Get in Touch:</p>
          <p className="footerinfo">
            <IoIosMailUnread /> info@ceet.res.in
          </p>
          <p className="footerinfo">
            <MdOutlinePhoneCallback /> 044-66469815
          </p>
          <p className="footerinfo">
            <IoLocation />
            E-309, E-Block, IIT Madras Research Park, <br />
            MGR Film City Road, Kanagam, Tharamani. <br />
            Chennai - 600113
          </p>
        </div>
        <div className="dividerline"></div>
        <div>
          <iframe
            title="IIT Madras Research Park"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.7019891559585!2d80.23784783067535!3d12.990902854647777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d7d6641728d%3A0xddfdb15c6538d927!2sIIT%20Madras%20Research%20Park!5e0!3m2!1sen!2sin!4v1740460935200!5m2!1sen!2sin"
            width="500rem"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map"
          ></iframe>
          <p className="rights" style={{ textAlign: "end" }}>
            ©2025. CEET. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
