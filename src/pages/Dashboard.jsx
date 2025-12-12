import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./../styles/dashboard.css";
import "./../styles/components.css";
import logo from "../assets/logo.png";
import { LuPencil } from "react-icons/lu";
import { CiDroplet } from "react-icons/ci";
import { SlPuzzle } from "react-icons/sl";
import { SlCursor } from "react-icons/sl";
import { CgNotes } from "react-icons/cg";
import { CiStar } from "react-icons/ci";
import { GoBell } from "react-icons/go";
import { VscCalendar } from "react-icons/vsc";
import { TbChartPie2 } from "react-icons/tb";
import { BiSpreadsheet } from "react-icons/bi";
import { HiOutlineMap } from "react-icons/hi";
import { BiLayer } from "react-icons/bi";
import { TbFileDescription } from "react-icons/tb";
import { CiLogout } from "react-icons/ci";
import { IoBug } from "react-icons/io5";
import { FaChevronRight, FaChevronDown } from "react-icons/fa";
// import { BiLayer } from "react-icons/bi";
import { LuMail } from "react-icons/lu";
import { MdOutlineReceipt } from "react-icons/md";

import {
  FaTachometerAlt,
  FaBars,
  FaAngleDown,
  FaAngleUp,
  FaAngleRight
} from "react-icons/fa";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openBase, setOpenBase] = useState(false);
  const [openButtons, setOpenButtons] = useState(false);
  const [openForms, setOpenForms] = useState(false);
  const [openIcons, setOpenIcons] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);
  const [openPages, setOpenPages] = useState(false); // New state for Pages dropdown
  const [openApps, setOpenApps] = useState(false);
  const [openInvoicing, setOpenInvoicing] = useState(false);
  const [openEmail, setOpenEmail] = useState(false);


  return (
    <div className="flex min-h-screen bg-[hsl(228,33%,97%)] font-sans">


      {/* SIDEBAR */}
      <div
        className={`sidebar flex flex-col #272b3d bg-[#1f1f2e] text-white transition-all duration-300 ${sidebarOpen ? "w-64" : "w-16"
          }`}
        onMouseEnter={() => setSidebarOpen(true)}
        onMouseLeave={() => setSidebarOpen(false)}
      >



        <div className="text-center mb-2 pb-[3px] border-b border-white/15">
          <img src={logo} className="w-[60%] pl-4" alt="logo" />
        </div>


        {/* Scrollable */}
        {/* Scrollable Menu */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-white/10 scrollbar-thumb-rounded hover:scrollbar-thumb-white/50">
          <ul className="list-none p-0 m-0 pb-0">
            <span
              className={`text-[15px] leading-[1.2] whitespace-nowrap transition-all duration-200
    ${sidebarOpen ? "opacity-100 ml-2" : "opacity-0 ml-0 w-0 overflow-hidden"}`}
            >
              Dashboard
            </span>

            <p className="text-[12px] font-bold text-[#FFFFFF61] mt-4 mx-4 mb-[5px] pr-20 uppercase">
              THEME
            </p>

            <li className="group flex items-center gap-3 px-4 py-3 mx-2 my-1 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer transition-all">
              <CiDroplet className="w-4 h-4 text-[#9aa0b8] group-hover:text-white shrink-0" />
              <span className="text-[15px] leading-[1.2] whitespace-nowrap">Colors</span>
            </li>

            <li className="group flex items-center gap-3 px-4 py-3 mx-2 my-1 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer transition-all">
              <LuPencil className="w-4 h-4 text-[#9aa0b8] group-hover:text-white shrink-0" />
              <span className="text-[15px] leading-[1.2] whitespace-nowrap">Typography</span>
            </li>

            <p className="text-[12px] font-bold text-[#FFFFFF61] uppercase mt-4 mb-[5px] ml-4">
              COMPONENTS
            </p>
            {/* BASE DROPDOWN */}
            <li
              className="group select-none cursor-pointer flex items-center justify-between 
             ml-2 mr-2 px-4 py-3 rounded-md hover:bg-[#2b2b3a] hover:text-white transition
             w-[calc(100%-1rem)]"
              onClick={() => setOpenBase(!openBase)}
            >
              {/* ICON + TEXT */}
              <div className="flex items-center gap-3">
                <SlPuzzle className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] group-hover:text-white">Base</span>
              </div>

              {/* ARROW */}
              {openBase ? (
                <FaAngleUp className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              ) : (
                <FaAngleDown className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              )}
            </li>






            {openBase && (
              <ul className="submenu space-y-1 ml-2">
                {/* Accordion */}
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>

                  <Link
                    to="/components/accordion"
                    className="text-[15px] text-[#9aa0b8] no-underline group-hover:text-white"
                  >
                    Accordion
                  </Link>
                </li>


                {/* Breadcrumb */}
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/breadcrumb" className="text-[15px]">Breadcrumb</Link>
                </li>

                {/* Calendar PRO */}
                <li className="flex items-center justify-between gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <div className="flex items-center gap-3 pl-0 pr-3 py-2">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/Base/calendar" className="text-[15px]">Calendar</Link>
                  </div>

                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md 
                       text-white text-[11px] font-semibold">
                    PRO
                  </span>
                </li>

                {/* Cards */}
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/cards" className="text-[15px]">Cards</Link>
                </li>

                {/* Carousel */}
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/carousel" className="text-[15px]">Carousel</Link>
                </li>

                {/* Collapse */}
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/collapse" className="text-[15px]">Collapse</Link>
                </li>

                {/* List Group */}
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/list-group" className="text-[15px]">List Group</Link>
                </li>

                {/* Navs & Tabs */}
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/nav-tabs" className="text-[15px]">Navs & Tabs</Link>
                </li>

                {/* Pagination */}
                <li className="flex items-center  gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/pagination" className="text-[15px]">Pagination</Link>
                </li>

                {/* Placeholders */}
                <li className="flex items-center  gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/placeholders" className="text-[15px]">Placeholders</Link>
                </li>

                {/* Popovers */}
                <li className="flex items-center  gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/popovers" className="text-[15px]">Popovers</Link>
                </li>

                {/* Progress */}
                <li className="flex items-center  gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/progress" className="text-[15px]">Progress</Link>
                </li>

                {/* Spinners */}
                <li className="flex items-center  gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/spinners" className="text-[15px]">Spinners</Link>
                </li>

                {/* Tables */}
                <li className="flex items-center  gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[8px] leading-none">○</span>
                  <Link to="/components/tables" className="text-[15px]">Tables</Link>
                </li>

                {/* Tooltips */}
                <li className="flex items-center  gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/components/tooltips" className="text-[15px]">Tooltips</Link>
                </li>

              </ul>
            )}

            <li
              className="group select-none cursor-pointer flex items-center justify-between 
             ml-2 mr-2 px-4 py-3 rounded-md hover:bg-[#2b2b3a] hover:text-white transition
             w-[calc(100%-1rem)]"
              onClick={() => setOpenButtons(!openButtons)}
            >
              {/* ICON + TEXT */}
              <div className="flex items-center gap-3">
                <SlCursor className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] group-hover:text-white">Buttons</span>
              </div>

              {/* ARROW */}
              {openButtons ? (
                <FaAngleUp className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              ) : (
                <FaAngleDown className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              )}
            </li>



            {openButtons && (
              <ul className="submenu space-y-1 ml-2">

                {/* Buttons */}
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/buttons" className="text-[15px]">Buttons</Link>
                </li>


                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/buttons-groups" className="text-[15px]">Buttons Groups</Link>
                </li>

                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/loading-buttons" className="text-[15px] no-underline hover:text-white">
                      Loading Buttons
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    PRO
                  </span>


                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/dropdowns" className="text-[15px]">Dropdowns</Link>
                </li>




              </ul>
            )}


            {/* FORMS DROPDOWN */}
            <li
              className="group select-none cursor-pointer flex items-center justify-between 
             ml-2 mr-2 px-4 py-3 rounded-md hover:bg-[#2b2b3a] hover:text-white transition
             w-[calc(100%-1rem)]"
              onClick={() => setOpenForms(!openForms)}
            >
              {/* ICON + TEXT */}
              <div className="flex items-center gap-3">
                <CgNotes className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] group-hover:text-white">Forms</span>
              </div>

              {/* ARROW */}
              {openForms ? (
                <FaAngleUp className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              ) : (
                <FaAngleDown className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              )}
            </li>


            {openForms && (
              <ul className="submenu space-y-1 ml-2">

                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/forms/auto-complete" className="text-[15px] no-underline hover:text-white">
                      Auto Complete
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    PRO
                  </span>


                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/forms/checks-radios" className="text-[15px]">Checks & Radios</Link>
                </li>
                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/forms/date-picker" className="text-[15px] no-underline hover:text-white">
                      Date Picker
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    PRO
                  </span>


                </li>
                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/forms/date-range-picker" className="text-[15px] no-underline hover:text-white">
                      Date Range Picker
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    PRO
                  </span>


                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/forms/floating-labels" className="text-[15px]">Floating labels</Link>
                </li>

                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/forms/form-controls" className="text-[15px]">Form Controls</Link>
                </li>


                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/forms/input-group" className="text-[15px]">Input group</Link>
                </li>

                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/forms/multi-select" className="text-[15px] no-underline hover:text-white">
                      Multi Select
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    PRO
                  </span>


                </li>
                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/forms/pasword-input" className="text-[15px] no-underline hover:text-white">
                      Password Input
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    PRO
                  </span>


                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/forms/range" className="text-[15px]">Range</Link>
                </li>


                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/forms/range-slider" className="text-[15px] no-underline hover:text-white">
                      Range Slider
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    PRO
                  </span>


                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/forms/rating" className="text-[15px]">Rating</Link>
                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/forms/select" className="text-[15px]">Select</Link>
                </li>


                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/forms/stepper" className="text-[15px] no-underline hover:text-white">
                      Stepper
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    PRO
                  </span>


                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/forms/layout" className="text-[15px]">Layout</Link>
                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/froms-validations" className="text-[15px]">Validations</Link>
                </li>
              </ul>
            )}
            {/* Icons */}

            <li
              className="group select-none cursor-pointer flex items-center justify-between 
             ml-2 mr-2 px-4 py-3 rounded-md hover:bg-[#2b2b3a] hover:text-white transition
             w-[calc(100%-1rem)]"
              onClick={() => setOpenIcons(!openIcons)}
            >
              {/* ICON + TEXT */}
              <div className="flex items-center gap-3">
                <CiStar className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] group-hover:text-white">Icons</span>
              </div>

              {/* ARROW */}
              {openIcons ? (
                <FaAngleUp className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              ) : (
                <FaAngleDown className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              )}
            </li>

            {openIcons && (
              <ul className="submenu space-y-1 ml-2">
                <li className="flex items-center justify-between pl-0 pr-4 py-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                  {/* Left side: hollow bullet + text */}
                  <div className="flex items-center gap-3">
                    <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                    <Link to="/icons/coreui-icons" className="text-[15px] no-underline hover:text-white">
                      CoreUI Icons
                    </Link>
                  </div>

                  {/* Right side: PRO badge */}
                  <span className="bg-[#51CC8A] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                    Free
                  </span>


                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/icons/coreui-brand" className="text-[15px]">CoreUI Icons-Brand</Link>
                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/icons/coreui-flag" className="text-[15px]">CoreUI Icons-Flag</Link>
                </li>
              </ul>
            )}

            {/* NOTIFICATIONS DROPDOWN */}
            <li
              className="group select-none cursor-pointer flex items-center justify-between 
             ml-2 mr-2 px-4 py-3 rounded-md hover:bg-[#2b2b3a] hover:text-white transition
             w-[calc(100%-1rem)]"
              onClick={() => setOpenNotifications(!openNotifications)}
            >
              {/* ICON + TEXT */}
              <div className="flex items-center gap-3">
                <GoBell className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] group-hover:text-white">Notifications</span>
              </div>

              {/* ARROW */}
              {openNotifications ? (
                <FaAngleUp className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              ) : (
                <FaAngleDown className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              )}
            </li>


            {openNotifications && (
              <ul className="submenu space-y-1 ml-2">
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/notifications/alert" className="text-[15px]">Alert</Link>
                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/notifications/badges" className="text-[15px]">Bages</Link>
                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/notifications/models" className="text-[15px]">Models</Link>
                </li>
                <li className="flex items-center gap-3 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                  <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                  <Link to="/notifications/toasts" className="text-[15px]">Toasts</Link>
                </li>
              </ul>
            )}

            <li className="submenu-item flex items-center justify-between pl-6 pr-4 py-2 rounded-md 
               hover:bg-[#2b2b3a] cursor-pointer">

              {/* ICON + TEXT */}
              <div className="flex items-center gap-3 pl-2 pr-3 py-2">
                <BiSpreadsheet className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] text-[#9aa0b8] group-hover:text-white">
                  Widgets
                </span>
              </div>

              {/* NEW TAG */}
              <span className="bg-gradient-to-tr from-[#747Af2] to-[#9a9cb5] px-2 py-[2px] 
                   rounded-md text-white text-[10px] font-semibold leading-none">
                New
              </span>

            </li>


            <p className="text-[12px] font-bold text-[#FFFFFF61] uppercase mt-4 mb-[5px] ml-4">
              PLGUINS
            </p>
            <li className="group flex items-center justify-between ml-4 px-4 py-3 pr-2 rounded-md 
               hover:bg-[#2b2b3a] cursor-pointer w-[calc(100%-1rem)]">

              {/* ICON + TEXT */}
              <div className="flex items-center gap-3">
                <VscCalendar className="w-4 h-4 text-[#9aa0b8] group-hover:text-white flex-shrink-0" />
                <span className="text-[15px] text-[#9aa0b8] group-hover:text-white whitespace-nowrap leading-[1.2]">
                  Calendar
                </span>
              </div>

              {/* NEW TAG */}
              <span className="bg-gradient-to-r from-[#ff1e7a] to-[#ff5ca0] px-2 py-[2px] 
                   rounded-md text-white text-[10px] font-semibold leading-none">
                New
              </span>

            </li>


            <li className="submenu-item flex items-center justify-between pl-6 pr-4 px-4 py-2 mx-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
              {/* ICON + TEXT */}
              <div className="flex items-center gap-3 pl-2 pr-3 py-2">
                <TbChartPie2 className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px]">Charts</span>
              </div>
            </li>
            <li className="submenu-item group flex items-center justify-between pl-6 pr-4 py-2 rounded-md 
               hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

              {/* ICON + TEXT */}
              <div className="flex items-center gap-3 pl-2 pr-3 py-2">
                <BiSpreadsheet className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] text-[#9aa0b8] group-hover:text-white">
                  Data Tables
                </span>
              </div>

              {/* NEW TAG */}
              <span className="bg-gradient-to-tr from-[#747Af2] to-[#9a9cb5] px-2 py-[2px] 
        rounded-md text-white text-[10px] font-semibold leading-none">
                New
              </span>

            </li>


            <li className="submenu-item flex items-center justify-between pl-6 pr-4 py-2 rounded-md 
               hover:bg-[#2b2b3a] cursor-pointer">

              {/* ICON + TEXT */}
              <div className="flex items-center gap-3 pl-2 pr-3 py-2">
                <VscCalendar className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] text-[#9aa0b8] group-hover:text-white">
                  Google Maps
                </span>
              </div>

              {/* NEW TAG */}
              <span className="bg-gradient-to-r from-[#ff1e7a] to-[#ff5ca0] px-2 py-[2px] 
                   rounded-md text-white text-[10px] font-semibold leading-none">
                New
              </span>

            </li>



            <p className="text-[15px] font-bold text-[#FFFFFF61] mt-4 mx-4 mb-[5px] uppercase">

            </p>
            {/* PAGES DROPDOWN - NEW ADDITION */}
            <li
              className="menu-item select-none cursor-pointer flex items-center justify-between px-4 py-3  pl-0 pr-3 gap-7 rounded-md 
             hover:bg-[#2b2b3a] hover:text-white transition"
              onClick={() => setOpenPages(!openPages)}
            >
              <div className="flex items-center gap-3 pr-2  ">
                <CiStar className="text-[#9aa0b8]" />
                <span className="text-[15px]">Pages</span>
              </div>

              {openPages ? (
                <FaAngleUp className="text-[#9aa0b8]" />
              ) : (
                <FaAngleDown className="text-[#9aa0b8]" />
              )}
            </li>

            {openPages && (
              <ul className="submenu space-y-1 ml-2">

                <li className="flex items-center gap-3 text-[#9aa0b8] hover:text-white hover:bg-[#2b2b3a] rounded-md p-[10px] cursor-pointer transition before:content-none">
                  <CiLogout className="text-[15px]" />
                  <Link
                    to="/pages/login"
                    className="text-[14px] w-full focus:outline-none focus:ring-0 focus:border-none"
                  >
                    Login
                  </Link>
                </li>

                <li className="flex items-center gap-3 text-[#9aa0b8] hover:text-white hover:bg-[#2b2b3a] rounded-md p-[10px] cursor-pointer transition before:content-none">
                  <CiLogout className="text-[18px]" />
                  <Link
                    to="/pages/register"
                    className="text-[14px] w-full focus:outline-none focus:ring-0 focus:border-none"
                  >
                    Register
                  </Link>
                </li>

                <li className="flex items-center gap-3 text-[#9aa0b8] hover:text-white hover:bg-[#2b2b3a] rounded-md p-[10px] cursor-pointer transition before:content-none">
                  <IoBug className="text-[18px]" />
                  <Link
                    to="/pages/error-404"
                    className="text-[14px] w-full focus:outline-none focus:ring-0 focus:border-none"
                  >
                    Error 404
                  </Link>
                </li>

                <li className="flex items-center gap-3 text-[#9aa0b8] hover:text-white hover:bg-[#2b2b3a] rounded-md p-[10px] cursor-pointer transition before:content-none">
                  <IoBug className="text-[18px]" />
                  <Link
                    to="/pages/error-500"
                    className="text-[14px] w-full focus:outline-none focus:ring-0 focus:border-none"
                  >
                    Error 500
                  </Link>
                </li>

              </ul>
            )}






            {/* ----------- APPS MAIN ITEM ----------- */}
            {/* ================= MAIN APPS DROPDOWN ================= */}
            <li
              className="group select-none cursor-pointer flex items-center justify-between 
             ml-2 mr-2 px-4 py-3 rounded-md hover:bg-[#2b2b3a] hover:text-white transition
             w-[calc(100%-1rem)]"
              onClick={() => setOpenApps(!openApps)}
            >
              {/* ICON + TEXT */}
              <div className="flex items-center gap-3">
                <BiLayer className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px] group-hover:text-white">Apps</span>
              </div>

              {/* ARROW */}
              {openApps ? (
                <FaAngleUp className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              ) : (
                <FaAngleDown className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
              )}
            </li>

            {openApps && (
              <ul className="submenu space-y-1 ml-2">


                {/* -------- Invoicing (level 1) -------- */}
                <li
                  className="flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-[#2b2b3a] hover:text-white rounded-md transition"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenInvoicing(!openInvoicing);
                  }}
                >
                  <div className="flex items-center gap-3">
                    <MdOutlineReceipt className="text-[#9aa0b8]" />
                    <span className="text-[15px] text-[#9aa0b8]">Invoicing</span>
                  </div>

                  {openInvoicing ? (
                    <FaAngleUp className="text-[#9aa0b8]" />
                  ) : (
                    <FaAngleDown className="text-[#9aa0b8]" />
                  )}
                </li>

                {/* -------- INVOICING SUBMENU (level 2) -------- */}
                {openInvoicing && (
                  <ul className="ml-5 mt-1 space-y-[2px] border-l border-[#2b2b3a] pl-4">

                    {/* ---- Invoicing item with PRO ---- */}
                    <li className="flex items-center justify-between py-2 pr-4 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">
                      <div className="flex items-center gap-4">
                        <span className="text-[#9aa0b8] text-[7px] leading-none">○</span>
                        <Link
                          to="/forms/date-range-picker"
                          className="text-[15px] text-[#9aa0b8] hover:text-white"
                        >
                          Invoicing
                        </Link>
                      </div>

                      <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md text-white text-[11px] font-semibold">
                        PRO
                      </span>
                    </li>

                    {/* ---- Email (level 2 trigger) ---- */}
                    <li
                      className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-[#2b2b3a] hover:text-white rounded-md transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenEmail(!openEmail);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <LuMail className="text-[#9aa0b8]" />
                        <span className="text-[15px] text-[#9aa0b8]">Email</span>
                      </div>

                      {openEmail ? (
                        <FaAngleUp className="text-[#9aa0b8]" />
                      ) : (
                        <FaAngleDown className="text-[#9aa0b8]" />
                      )}
                    </li>

                    {/* ---- EMAIL SUBMENU (level 3) ---- */}
                    {openEmail && (
                      <ul className="ml-6 mt-1 space-y-[2px]">

                        <li className="flex items-center justify-between gap-7 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                          <div className="flex items-center gap-7 pl-0 pr-3 py-2">
                            <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                            <Link to="/apps/invoicing/email/inbox" className="text-[15px]">Inbox</Link>
                          </div>

                          <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md 
                       text-white text-[11px] font-semibold">
                            PRO
                          </span>
                        </li>

                        <li className="flex items-center justify-between gap-7 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                          <div className="flex items-center gap-7 pl-0 pr-3 py-2">
                            <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                            <Link to="/apps/invoicing/email/message" className="text-[15px]">Message</Link>
                          </div>

                          <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md 
                       text-white text-[11px] font-semibold">
                            PRO
                          </span>
                        </li>

                        <li className="flex items-center justify-between gap-7 pl-0 pr-3 py-2
                   rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

                          <div className="flex items-center gap-7 pl-0 pr-3 py-2">
                            <span className="text-[#9aa0b8] text-[6px] leading-none">○</span>
                            <Link to="/apps/invoicing/email/compass" className="text-[15px]">Compass</Link>
                          </div>

                          <span className="bg-[#ff1e7a] px-2 py-[2px] rounded-md 
                       text-white text-[11px] font-semibold">
                            PRO
                          </span>
                        </li>

                      </ul>
                    )}
                  </ul>
                )}

              </ul>
            )}

            <li className="submenu-item flex items-center justify-between px-4 py-3 mx-2 rounded-md hover:bg-[#2b2b3a] hover:text-white cursor-pointer">

              {/* ICON + TEXT */}
              <div className="flex items-center gap-3">
                <TbFileDescription className="w-4 h-4 text-[#9aa0b8] group-hover:text-white" />
                <span className="text-[15px]">Docs</span>
              </div>

            </li>

            {/* SYSTEM UTILIZATION WIDGET */}
            <p className="text-[12px] font-bold text-[#FFFFFF61] uppercase mt-4 mb-[0px] ml-4">
              SYSTEM UTILIZATION
            </p>



            <div className="system-widget p-[10px] my-[5px] mx-[8px] bg-[#1f1f2e] rounded-md">
              {/* CPU Usage */}
              <div className="widget-item mb-[10px]">
                <span className="text-[12px] text-[#9aa0b8] font-semibold block mb-[6px]">
                  CPU USAGE
                </span>
                <div className="progress-bar cpu h-[3px] w-full bg-[#2b2b3a] rounded-full overflow-hidden">
                  <div
                    className="progress h-full bg-gradient-to-r from-[#ff1e7a] to-[#ff5ca0]"
                    style={{ width: "25%" }}
                  ></div>
                </div>
                <small className="text-[13.125px] text-[#848c9d] block mt-1">
                  358 processes. 1/4 cores
                </small>
              </div>

              {/* Memory Usage */}
              <div className="widget-item mb-[10px]">
                <span className="text-[13.25px] text-[#9aa0b8] font-semibold block mb-[6px]">
                  MEMORY USAGE
                </span>
                <div className="progress-bar memory h-[4px] w-full bg-[#2b2b3a] rounded-full overflow-hidden">
                  <div
                    className="progress h-full bg-gradient-to-r from-[#1e90ff] to-[#00d4ff]"
                    style={{ width: "75%" }}
                  ></div>
                </div>
                <small className="text-[13.125px] text-[#848c9d] block mt-1">
                  11444MB/16384MB
                </small>
              </div>

              {/* SSD Usage */}
              <div className="widget-item mb-[10px]">
                <span className="text-[13.25px] text-[#9aa0b8] font-semibold block mb-[6px]">
                  SSD USAGE
                </span>
                <div className="progress-bar ssd h-[5px] w-full bg-[#2b2b3a] rounded-full overflow-hidden">
                  <div
                    className="progress h-full bg-gradient-to-r from-[#32cd32] to-[#7fff00]"
                    style={{ width: "100%" }}
                  ></div>
                </div>
                <small className="text-[13.125px] text-[#848c9d] block mt-1">
                  243GB/256GB
                </small>
              </div>
            </div>

          </ul>
        </div >
      </div >

      {/* TOP NAV */}
      <div className="flex-1 flex flex-col" >
        <div className="h-1000 bg-white flex items-center px-5 shadow-lg border-b border-gray-200">

          <div className="nav-icons">
            <FaBars
              className="text-2xl cursor-pointer"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            />

          </div>
        </div>

        <div className="p-5px">
          <h1>Dashboard</h1>
          <p>Your dashboard content goes here...</p>
        </div>
      </div >
    </div >
  );
}