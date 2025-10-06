'use client';
import { useState } from 'react';

const products = {
  bestSellers: [
    {
      id: 1,
      name: 'Balltip nullaelit',
      price: 55,
      oldPrice: 65,
      image: '/Balltip nullaelit.jpg',
    },
    {
      id: 2,
      name: 'Cenison meatloa',
      price: 62,
      image: '/Cenison meatloa.jpg',
    },
    {
      id: 3,
      name: 'Chicken swinesha',
      price: 56,
      image: '/Chicken swinesha.jpg',
    },
  ],
  newArrivals: [
    {
      id: 4,
      name: 'New Arrival Chair',
      price: 75,
      image: '/Red Chair.jpg',
    },
    {
      id: 5,
      name: 'Modern Lamp',
      price: 30,
      image: '/Green Lamp.jpg',
    },
    {
      id: 6,
      name: 'Classic Clock',
      price: 45,
      image: '/clock.jpg',
    },
  ],
};

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState('bestSellers');

  const handleTabChange = (tab) => setActiveTab(tab);

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <div className="flex space-x-4 mb-6 border-b pb-2">
        <button
          className={`text-lg font-semibold ${activeTab === 'bestSellers' ? 'border-b-2 border-red-500 text-red-500' : 'text-gray-600'}`}
          onClick={() => handleTabChange('bestSellers')}
        >
          Best Sellers
        </button>
        <button
          className={`text-lg font-semibold ${activeTab === 'newArrivals' ? 'border-b-2 border-red-500 text-red-500' : 'text-gray-600'}`}
          onClick={() => handleTabChange('newArrivals')}
        >
          New Arrivals
        </button>
      </div>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {products[activeTab].map((product) => (
          <div key={product.id} className="border p-4 rounded hover:shadow transition">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-contain mb-4"
            />
            <h3 className="font-medium text-lg mb-2">{product.name}</h3>
            <div className="flex items-center space-x-2">
              <span className="text-red-600 font-bold">${product.price}</span>
              {product.oldPrice && (
                <span className="line-through text-gray-400 text-sm">${product.oldPrice}</span>
              )}
            </div>
            <button className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
