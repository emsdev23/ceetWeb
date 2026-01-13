import React from "react";
import * as FaIcons from "react-icons/fa";
import * as AiIcons from "react-icons/ai";
import * as IoIcons from "react-icons/io";
import * as RiIcons from "react-icons/ri";
import { FaChalkboardTeacher } from "react-icons/fa";
import { MdPeopleAlt } from "react-icons/md";

import { MdGroups } from "react-icons/md";
import { MdSummarize } from "react-icons/md";

//--------------tech Initiatives iocns
import { SiTransportforlondon } from "react-icons/si";
import { LuThermometerSnowflake } from "react-icons/lu";
import { TbZoomMoney } from "react-icons/tb";
import { FaHouseFloodWaterCircleArrowRight } from "react-icons/fa6";
import { GiEnergyBreath } from "react-icons/gi";
import { GrTechnology } from "react-icons/gr";
import { MdOutlineSecurity } from "react-icons/md";

//--------------commitee members icon
import { FaPeopleGroup } from "react-icons/fa6";

import { AiOutlineApartment } from "react-icons/ai";
export const SidebarData = [
  {
    title: "Home",
    path: "/",
    // icon: <AiIcons.AiFillHome size="20px" />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,
  },
  // {
  //   title: "About Us",
  //   path: "/AboutUs",
  //   //icon: <MdSummarize size="20px" />,
  // },

  // {
  //   title: "Incubatees",
  //   path: "/incubatees",
  //   //icon: <FaChalkboardTeacher size="20px" />,
  // },

  {
    title: "Initiavites",
    //path: "/reports",
    //icon: <MdPeopleAlt size="20px" />,
    iconClosed: <RiIcons.RiArrowDownSFill />,
    iconOpened: <RiIcons.RiArrowUpSFill />,

    subNav: [
      {
        title: "Net Zero ",
        //path: "/Initiatives/Transportation",
        iconClosed: <RiIcons.RiArrowDownSFill />,
        iconOpened: <RiIcons.RiArrowUpSFill />,
        subNav: [
          {
            title: "E-Mobility",
            path: "/NetZero/mobility",
            // icon: <SiTransportforlondon size="20px" />,
          },
          {
            title: "Energy Storage",
            path: "/NetZero/EnergyStorage",
            // icon: <SiTransportforlondon size="20px" />,
          },
          {
            title: "Analytics",
            path: "/NetZero/Analytics",
            // icon: <TbZoomMoney size="20px" />,
          },
        ],
      },
      {
        title: "Energy Efficiency",
        //path: "/Initiatives/Transportation",
        iconClosed: <RiIcons.RiArrowDownSFill />,
        iconOpened: <RiIcons.RiArrowUpSFill />,
        subNav: [
          {
            title: "EMS",
            path: "/EnergyEfficiency/EMS",
            // icon: <SiTransportforlondon size="20px" />,
          },
          {
            title: "Motors and Controllers",
            path: "/EnergyEfficiency/MotorsandControllers",
            // icon: <TbZoomMoney size="20px" />,
          },
        ],
      },
      {
        title: "Circularity",
        path: "/Circularity",
        // icon: <LuThermometerSnowflake size="20px" />,
        cName: "sub-nav",
      },
    ],
  },

  {
    title: "People",
    path: "/People",
    //icon: <AiOutlineApartment size="20px" />,
  },

  // {
  //   title: " Committee Members",
  //   //path: "/messages",
  //   //icon: <MdGroups size="25px" />,

  //   iconClosed: <RiIcons.RiArrowDownSFill />,
  //   iconOpened: <RiIcons.RiArrowUpSFill />,

  //   subNav: [
  //     {
  //       title: " Advisory Board Committee",
  //       path: "/AdvisoryCommitteeMembers",
  //       //icon: <FaPeopleGroup size="20px" />,
  //     },
  //     {
  //       title: "Technical Advisory Committee",
  //       path: "/TechnicalAdvisoryCommittee",
  //       //icon: <FaPeopleGroup size="20px" />,
  //     },
  //     {
  //       title: "ITEL Incubation Committee",
  //       path: "/ITELIncubationCommittee",
  //       //icon: <FaPeopleGroup size="20px" />,
  //     },
  //   ],
  // },
  {
    title: "About Us",
    path: "/AboutUs",
    //icon: <AiOutlineApartment size="20px" />,
  },
  {
    title: "Contact",
    path: "/Contact",
    //icon: <AiOutlineApartment size="20px" />,
  },
];
