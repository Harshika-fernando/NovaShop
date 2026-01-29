import React, { useState } from "react";
import { Filter, ChevronDown } from "react-feather";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 129.99,
      originalPrice: 199.99,
      image: "https://via.placeholder.com/300x300?text=Headphones",
      category: "Electronics",
      rating: 5,
      reviews: 128,
      discount: 35,
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 299.99,
      image: "https://via.placeholder.com/300x300?text=Watch",
      category: "Electronics",
      rating: 4,
      reviews: 85,
      isNew: true,
    },
    {
      id: 3,
      name: "USB-C Cable",
      price: 9.99,
      originalPrice: 14.99,
      image: "https://via.placeholder.com/300x300?text=Cable",
      category: "Accessories",
      rating: 4,
      reviews: 203,
      discount: 33,
    },
    {
      id: 4,
      name: "Laptop Stand",
      price: 49.99,
      image: "https://via.placeholder.com/300x300?text=Stand",
      category: "Accessories",
      rating: 5,
      reviews: 67,
      isNew: true,
    },
    {
      id: 5,
      name: "Portable Speaker",
      price: 79.99,
      image: "https://via.placeholder.com/300x300?text=Speaker",
      category: "Electronics",
      rating: 4,
      reviews: 92,
    },
    {
      id: 6,
      name: "Phone Mount",
      price: 19.99,
      image: "https://via.placeholder.com/300x300?text=Mount",
      category: "Accessories",
      rating: 5,
      reviews: 156,
    },
    {
      id: 7,
      name: "Wireless Charger",
      price: 34.99,
      originalPrice: 49.99,
      image: "https://via.placeholder.com/300x300?text=Charger",
      category: "Electronics",
      rating: 4,
      reviews: 89,
      discount: 30,
    },
    {
      id: 8,
      name: "Phone Case",
      price: 24.99,
      image: "https://via.placeholder.com/300x300?text=Case",
      category: "Accessories",
      rating: 4,
      reviews: 234,
      isNew: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Shop All Products
          </h1>
          <p className="text-gray-600">
            Discover our complete collection of premium products
          </p>
        </div>
      </section>

      {/* Shop Layout */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-64 flex-shrink-0`}
          >
            <div className="bg-white rounded-xl p-6 sticky top-24">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Filter size={20} /> Filters
              </h3>

              {/* Price Filter */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Price Range
                </h4>
                <input type="range" min="0" max="500" className="w-full" />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>$0</span>
                  <span>$500+</span>
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">Category</h4>
                <ul className="space-y-2">
                  {[
                    "Electronics",
                    "Accessories",
                    "Fashion",
                    "Home & Garden",
                  ].map((cat) => (
                    <li key={cat}>
                      <label className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded text-black"
                        />
                        {cat}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Rating</h4>
                <ul className="space-y-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <li key={stars}>
                      <label className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded text-black"
                        />
                        <span>{"⭐".repeat(stars)}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full btn-primary text-sm py-2">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Products Section */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 bg-white p-4 rounded-xl">
              <p className="text-gray-600">
                Showing <span className="font-bold text-gray-900">8</span>{" "}
                products
              </p>
              <div className="flex gap-4 w-full md:w-auto">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="md:hidden btn-secondary text-sm py-2"
                >
                  <Filter size={16} className="inline mr-2" /> Filters
                </button>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 focus:border-black focus:outline-none"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-12">
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100">
                Previous
              </button>
              <button className="px-4 py-2 rounded-lg bg-black text-white">
                1
              </button>
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100">
                2
              </button>
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100">
                3
              </button>
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
