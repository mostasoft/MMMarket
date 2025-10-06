"use client";
import Image from "next/image";
import { FaStar } from "react-icons/fa";

const themes = [
  {
    id: 1,
    name: "Avone - Multipurpose Shopify Theme OS 2.0",
    author: "adornThemes",
    category: "Fashion",
    price: "$89",
    rating: 5,
    reviews: "(556)",
    sales: "10.9K Sales",
    img: "/avone.jpg", // replace with your local image
  },
  {
    id: 2,
    name: "Vegist - The Vegetables, Supermarket & Organic Food Shopify 2.0",
    author: "spacingtech_webify",
    category: "Shopping",
    price: "$59",
    rating: 4.5,
    reviews: "(165)",
    sales: "977 Sales",
    img: "/vegist.jpg",
  },
  {
    id: 3,
    name: "Suruchi - Multipurpose Shopify Theme OS 2.0 - RTL",
    author: "hooktheme",
    category: "Fashion",
    price: "$29",
    rating: 5,
    reviews: "(84)",
    sales: "1.3K Sales",
    img: "/suruchi.jpg",
  },
];

export default function TopRated() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Top rated</h2>
        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium">
          View all
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {themes.map((theme) => (
          <div
            key={theme.id}
            className="bg-white rounded-lg border hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            {/* Image */}
            <div className="relative w-full h-52">
              <Image
                src={theme.img}
                alt={theme.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="text-gray-800 font-semibold text-sm leading-snug mb-1">
                {theme.name}
              </h3>
              <p className="text-xs text-gray-500 mb-2">
                by <span className="text-blue-600">{theme.author}</span> in{" "}
                {theme.category}
              </p>

              {/* Price, Rating, and Sales */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-semibold text-gray-900">
                  {theme.price}
                </span>
                <div className="flex items-center space-x-1 text-yellow-500">
                  {Array.from({ length: Math.floor(theme.rating) }).map(
                    (_, i) => (
                      <FaStar key={i} size={14} />
                    )
                  )}
                  <span className="text-gray-600 text-xs">
                    {theme.reviews}
                  </span>
                </div>
              </div>

              {/* Sales and Button */}
              <div className="flex justify-between items-center text-sm">
                <p className="text-gray-500">{theme.sales}</p>
                <button className="border border-gray-300 text-gray-700 hover:bg-gray-100 px-3 py-1 rounded-md text-sm font-medium">
                  Live Preview
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
