"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Heart, ShoppingCart, Filter } from "lucide-react";
import FilterSidebar from "./SideBar";

const BottomNav = () => {
  const [showFilter, setShowFilter] = useState(false);
  const filterButtonRef = useRef(null);
  const sidebarRef = useRef(null);

  // Close sidebar if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        filterButtonRef.current &&
        !filterButtonRef.current.contains(event.target)
      ) {
        setShowFilter(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-[#e9342b] text-white relative">
      <div className="container mx-auto flex items-center justify-between px-6 h-16 relative">
        {/* Left: Add Filter Button */}
        <div ref={filterButtonRef}>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="bg-[#d22e26] px-4 py-2 rounded flex items-center font-semibold hover:bg-[#b82620] transition"
          >
            <Filter size={18} className="mr-2" />
            ADD FILTER
          </button>
        </div>

        {/* Middle: Search Bar */}
        <div className="flex items-center bg-white rounded overflow-hidden text-gray-700 w-1/2">
          <select className="bg-gray-100 text-gray-600 px-3 py-2 outline-none border-r text-sm">
            <option>All Category</option>
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Clothing</option>
            <option>Accessories</option>
          </select>
          <input
            type="text"
            placeholder="Search"
            className="px-4 py-2 outline-none flex-grow"
          />
          <button className="bg-[#d22e26] hover:bg-[#b82620] px-4 py-2 text-white">
            <Search size={18} />
          </button>
        </div>

        {/* Right: Icons and Cart */}
        <div className="flex items-center space-x-6">
          <a href="#" className="hover:text-gray-200 relative">
            <Heart size={20} />
          </a>

          <div className="relative flex items-center hover:text-gray-200">
            <ShoppingCart size={20} />
            <span className="absolute -top-2 -right-2 bg-white text-[#e9342b] text-xs font-bold rounded-full px-1">
              0
            </span>
          </div>

          <div className="text-sm text-right">
            <p className="font-semibold">My Cart</p>
            <p className="text-xs text-white/90">$0.00</p>
          </div>
        </div>
      </div>

      {/* Filter Sidebar */}
      {showFilter && (
        <div
          ref={sidebarRef}
          className="absolute z-50 mt-2"
          style={{ left: filterButtonRef.current?.offsetLeft, width: "320px" }}
        >
          <FilterSidebar/>
        </div>
      )}
    </div>
  );
};

export default BottomNav;
