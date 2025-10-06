"use client";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "/products/headphones.png",
    price: 99,
    originalPrice: 149,
    discount: 34,
  },
  {
    id: 2,
    name: "Smart Watch",
    image: "/products/smartwatch.png",
    price: 79,
    originalPrice: 129,
    discount: 38,
  },
  {
    id: 3,
    name: "Gaming Mouse",
    image: "/products/mouse.png",
    price: 49,
    originalPrice: 79,
    discount: 38,
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    image: "/products/speaker.png",
    price: 59,
    originalPrice: 99,
    discount: 40,
  },
];

export default function DealsSection() {
  return (
    <section className="bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            🔥 Deals & Offers
          </h2>
          <button className="text-green-600 font-semibold hover:underline text-sm md:text-base">
            View All
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center hover:shadow-lg transition"
            >
              {/* Product Image */}
              <div className="relative w-32 h-32 mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Product Name */}
              <h3 className="text-gray-800 font-semibold text-sm md:text-base text-center mb-1">
                {product.name}
              </h3>

              {/* Price & Discount */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-green-600 font-bold text-sm md:text-base">
                  ${product.price}
                </span>
                <span className="text-gray-400 line-through text-xs md:text-sm">
                  ${product.originalPrice}
                </span>
                <span className="text-red-500 text-xs md:text-sm font-semibold">
                  {product.discount}% OFF
                </span>
              </div>

              {/* CTA Button */}
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-xs md:text-sm transition">
                Shop Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
