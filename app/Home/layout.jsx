"use client";

import { useState } from "react";
import { Search, Heart, ShoppingCart, Filter, X } from "lucide-react";
import FilterSidebar from "./SideBar";

// Default Products
const productsData = [
  {
    id: 1,
    img: "/Red Chair.jpg",
    name: "Red Chair",
    price: 120,
    size: "Medium",
    features: ["Eco-Friendly", "Waterproof"],
    colors: ["Red"],
    subcategory: "Furniture",
  },
  {
    id: 2,
    img: "/Blue Sofa.jpg",
    name: "Blue Sofa",
    price: 300,
    size: "Large",
    features: ["Best Seller"],
    colors: ["Blue"],
    subcategory: "Living Room",
  },
  {
    id: 3,
    img: "/Green Lamp.jpg",
    name: "Green Lamp",
    price: 45,
    size: "Small",
    features: ["New Arrival"],
    colors: ["Green"],
    subcategory: "Decor",
  },
  {
    id: 4,
    img: "/Yellow Table.jpg",
    name: "Yellow Table",
    price: 200,
    size: "Large",
    features: ["Eco-Friendly"],
    colors: ["Yellow"],
    subcategory: "Furniture",
  },
  {
    id: 5,
    img: "/Black Shelf.jpg",
    name: "Black Shelf",
    price: 150,
    size: "Medium",
    features: ["Waterproof"],
    colors: ["Black"],
    subcategory: "Bedroom",
  },
  {
    id: 6,
    img: "/White Nightstand.jpg",
    name: "White Nightstand",
    price: 80,
    size: "Small",
    features: ["New Arrival"],
    colors: ["White"],
    subcategory: "Bedroom",
  },
  {
    id: 7,
    img: "/Brown Coffee Table.jpg",
    name: "Brown Coffee Table",
    price: 220,
    size: "Large",
    features: ["Best Seller"],
    colors: ["Brown"],
    subcategory: "Living Room",
  },
  {
    id: 8,
    img: "/Pink Vase.jpg",
    name: "Pink Vase",
    price: 35,
    size: "Small",
    features: ["Eco-Friendly"],
    colors: ["Pink"],
    subcategory: "Decor",
  },
  {
    id: 9,
    img: "/Gray Wardrobe.jpg",
    name: "Gray Wardrobe",
    price: 400,
    size: "X-Large",
    features: ["Waterproof"],
    colors: ["Gray"],
    subcategory: "Bedroom",
  },
  {
    id: 10,
    img: "/Orange Armchair.jpg",
    name: "Orange Armchair",
    price: 180,
    size: "Medium",
    features: ["New Arrival", "Eco-Friendly"],
    colors: ["Orange"],
    subcategory: "Living Room",
  },
];

const Layout = () => {
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    size: "",
    features: [],
    colors: [],
    price: 500,
    subcategories: [],
  });

  // Filter products live
  const filteredProducts = productsData.filter((product) => {
    if (
      filters.search &&
      !product.name.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false;
    if (filters.size && product.size !== filters.size) return false;
    if (
      filters.features.length > 0 &&
      !filters.features.every((f) => product.features.includes(f))
    )
      return false;
    if (
      filters.colors.length > 0 &&
      !filters.colors.some((c) => product.colors.includes(c))
    )
      return false;
    if (filters.price && product.price > filters.price) return false;
    if (
      filters.subcategories.length > 0 &&
      !filters.subcategories.includes(product.subcategory)
    )
      return false;
    return true;
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <FilterSidebar filters={filters} setFilters={setFilters} />
      </div>

      {/* Mobile Sidebar Overlay */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setShowMobileFilter(false)}
          ></div>
          <div className="relative z-50 w-64 bg-white shadow-lg p-4">
            <button
              className="mb-4 flex items-center space-x-2"
              onClick={() => setShowMobileFilter(false)}
            >
              <X size={20} /> <span>Close</span>
            </button>
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 p-6">
        {/* Top bar */}

        {/* Mobile Filter Button */}
        <div className="md:hidden mb-4">
          <button
            onClick={() => setShowMobileFilter(true)}
            className="bg-[#e9342b] text-white px-4 py-2 rounded flex items-center space-x-2"
          >
            <Filter size={18} />
            <span>Filter</span>
          </button>
        </div>

        {/* Search bar */}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white p-4 rounded shadow hover:shadow-lg transition"
              >
                <div className="h-40 bg-gray-200 rounded mb-2 flex items-center justify-center">
                  {product.img ? (
                    <img
                      src={product.img}
                      alt={product.name}
                      className="h-full object-contain"
                    />
                  ) : (
                    <span className="text-gray-400 text-sm">No Image</span>
                  )}
                </div>
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-red-500 font-bold">${product.price}</p>
                <p className="text-gray-500 text-xs">Size: {product.size}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 col-span-full">No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Layout;
