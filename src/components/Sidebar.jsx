import React, { useContext } from "react";
import { Link } from "react-router-dom";
// icons
import { GrClose } from "react-icons/gr";
import { MdDashboard } from "react-icons/md";
import { BsGraphUp } from "react-icons/bs";
import { FaShoppingCart } from "react-icons/fa";
import { FiSettings } from "react-icons/fi";
// sidebar context
import { SidebarContext } from "../contexts/SidebarContext";

const Sidebar = () => {
  // sidebar close button
  const { isOpen, handleClose } = useContext(SidebarContext);
  // menu items close if clcik outside
  const handleClick = (e) => {
    if (e.target.classList.contains("sidebar")) {
      handleClose();
    }
  };

  return (
    <div
      onClick={(e) => handleClick(e)}
      id="sidebar"
      className={`${
        isOpen ? "left-0" : "-left-full"
      } w-full bg-primary fixed top-0 h-full text-text md:w-[50vw] xl:max-w-[439px] transition-all duration-300 z-20 px-4 lg:px-[35px]`}
    >
      <div className="flex items-center justify-between py-6">
        {/* title */}
        <div className="sm:text-3xl text-2xl">
          <h2>Ecommerce Dashboard</h2>
        </div>
        {/* close icon */}
        <div className="text-2xl">
          <GrClose
            className="cursor-pointer"
            onClick={() => handleClose()}
          ></GrClose>
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-7">
        <Link
          onClick={() => handleMenuItemClick()}
          to="/"
          className="flex items-center gap-2 text-2xl cursor-pointer"
        >
          <MdDashboard />
          <h4>Dashboard</h4>
        </Link>
        <Link
          onClick={() => handleMenuItemClick()}
          to="/order"
          className="flex items-center gap-2 text-2xl cursor-pointer"
        >
          <FaShoppingCart />
          <h4>Orders</h4>
        </Link>
        <Link
          onClick={() => handleMenuItemClick()}
          to="/analytics"
          className="flex items-center gap-2 text-2xl cursor-pointer"
        >
          <BsGraphUp />
          <h4>Analytics</h4>
        </Link>
        <Link
          to="/settings"
          onClick={() => handleMenuItemClick()}
          className="flex items-center gap-2 text-2xl cursor-pointer"
        >
          <FiSettings />
          <h4>Settings</h4>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
