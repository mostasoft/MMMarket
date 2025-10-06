"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

const FilterSidebar = ({ filters, setFilters }) => {
  const [open, setOpen] = useState({
    search: true,
    radio: true,
    checkbox: true,
    select: true,
    manufacturer: true,
    price: true,
    subcategory: true,
  });

  const toggle = (section) =>
    setOpen((prev) => ({ ...prev, [section]: !prev[section] }));

  // Options
  const sizes = ["Small", "Medium", "Large", "X-Large"];
  const features = ["Eco-Friendly", "Waterproof", "New Arrival", "Best Seller"];
  const colors = ["Red", "Blue", "Green", "Yellow", "Black", "White"];
  const manufacturers = ["HTC", "Palm", "Hewlett-Packard", "Apple", "Sony", "Samsung"];
  const subcategories = ["Decor", "Living Room", "Furniture", "Bedroom", "Bathroom", "Kitchen"];
  const maxPrice = 500;

  return (
    <aside className="w-64 bg-white border border-gray-200 p-4 text-gray-800 text-sm rounded-md shadow-md h-full overflow-y-auto">
      <h2 className="font-semibold text-gray-900 mb-3 uppercase">Shop By</h2>

      {/* Search */}
      <div className="mb-3 border-b pb-3">
        <button
          onClick={() => toggle("search")}
          className="flex justify-between items-center w-full font-semibold"
        >
          Search <ChevronDown size={16} />
        </button>
        {open.search && (
          <input
            type="text"
            placeholder="Search..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full border border-gray-300 rounded-md py-1 px-2 mt-2 focus:outline-none focus:ring-1 focus:ring-red-500"
          />
        )}
      </div>

      {/* Size (Radio) */}
      <div className="mb-3 border-b pb-3">
        <button
          onClick={() => toggle("radio")}
          className="flex justify-between items-center w-full font-semibold"
        >
          Size <ChevronDown size={16} />
        </button>
        {open.radio && (
          <ul className="mt-2 space-y-1">
            {sizes.map((item) => (
              <li key={item} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="size"
                  value={item}
                  checked={filters.size === item}
                  onChange={(e) => setFilters({ ...filters, size: e.target.value })}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Features (Checkbox) */}
      <div className="mb-3 border-b pb-3">
        <button
          onClick={() => toggle("checkbox")}
          className="flex justify-between items-center w-full font-semibold"
        >
          Features <ChevronDown size={16} />
        </button>
        {open.checkbox && (
          <ul className="mt-2 space-y-1">
            {features.map((item) => (
              <li key={item} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  value={item}
                  checked={filters.features.includes(item)}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (filters.features.includes(value)) {
                      setFilters({
                        ...filters,
                        features: filters.features.filter((f) => f !== value),
                      });
                    } else {
                      setFilters({ ...filters, features: [...filters.features, value] });
                    }
                  }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Color */}
      <div className="mb-3 border-b pb-3">
        <button
          onClick={() => toggle("select")}
          className="flex justify-between items-center w-full font-semibold"
        >
          Color <ChevronDown size={16} />
        </button>
        {open.select && (
          <ul className="mt-2 space-y-1">
            {colors.map((item) => (
              <li key={item} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  value={item}
                  checked={filters.colors.includes(item)}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (filters.colors.includes(value)) {
                      setFilters({
                        ...filters,
                        colors: filters.colors.filter((c) => c !== value),
                      });
                    } else {
                      setFilters({ ...filters, colors: [...filters.colors, value] });
                    }
                  }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Price */}
      <div className="mb-3 border-b pb-3">
        <button
          onClick={() => toggle("price")}
          className="flex justify-between items-center w-full font-semibold"
        >
          Price <ChevronDown size={16} />
        </button>
        {open.price && (
          <div className="mt-2">
            <input
              type="range"
              min="0"
              max={maxPrice}
              value={filters.price}
              onChange={(e) => setFilters({ ...filters, price: Number(e.target.value) })}
              className="w-full accent-red-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>$0</span>
              <span>${maxPrice}</span>
            </div>
          </div>
        )}
      </div>

      {/* Subcategory */}
      <div className="mb-3">
        <button
          onClick={() => toggle("subcategory")}
          className="flex justify-between items-center w-full font-semibold"
        >
          Subcategory <ChevronDown size={16} />
        </button>
        {open.subcategory && (
          <ul className="mt-2 space-y-1">
            {["Decor", "Living Room", "Furniture", "Bedroom", "Bathroom", "Kitchen"].map(
              (item) => (
                <li key={item} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    value={item}
                    checked={filters.subcategories.includes(item)}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (filters.subcategories.includes(value)) {
                        setFilters({
                          ...filters,
                          subcategories: filters.subcategories.filter((s) => s !== value),
                        });
                      } else {
                        setFilters({
                          ...filters,
                          subcategories: [...filters.subcategories, value],
                        });
                      }
                    }}
                  />
                  <span>{item}</span>
                </li>
              )
            )}
          </ul>
        )}
      </div>

      {/* Reset Button */}
      <button
        onClick={() =>
          setFilters({
            search: "",
            size: "",
            features: [],
            colors: [],
            price: 500,
            subcategories: [],
          })
        }
        className="w-full bg-gray-100 border border-gray-300 rounded-md py-2 font-semibold text-gray-700 hover:bg-red-500 hover:text-white transition mt-3"
      >
        Reset All
      </button>
    </aside>
  );
};

export default FilterSidebar;
