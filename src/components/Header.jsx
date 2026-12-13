import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
// icons
import { FiMenu, FiBell } from "react-icons/fi";
// sidebarcontext
import { SidebarContext } from "../contexts/SidebarContext";
// components
import Order from './Order';
import Analytics from './Analytics';
import Settings from './Settings';
const Header = () => {
  // for sidebar state
  const { isOpen, setIsOpen } = useContext(SidebarContext);
 
  return (
    <div className="bg-primary">
      <div className="mx-auto md:px-12 px-4 py-3 flex items-center justify-between text-3xl text-white">
        <div className="flex items-center gap-3">
          {/* menu icon */}
          <div className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            <FiMenu />
          </div>
          {/* title */}
          <div>
            <h1>Ecommerce Website</h1>
          </div>
        </div>
        {/* notification icon */}
        <Link
          to="/notification"
          className="cursor-pointer"
        >
          <FiBell />
        </Link>
      </div>
    </div>
  );
};

export default Header;
