import React from "react";
import { ChevronRight, Search } from "react-feather";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 129.99,
      originalPrice: 199.99,
      image: "https://via.placeholder.com/300x300?text=Headphones",
      category: "Electronics",
      rating: 5,
      reviews: 128,
      discount: 35,
      isNew: false,
    },
    {
      id: 2,
      name: "Smart Watch Pro",
      price: 299.99,
      image: "https://via.placeholder.com/300x300?text=Smartwatch",
      category: "Electronics",
      rating: 4,
      reviews: 85,
      isNew: true,
      discount: 0,
    },
    {
      id: 3,
      name: "Laptop Backpack",
      price: 49.99,
      image: "https://via.placeholder.com/300x300?text=Backpack",
      category: "Accessories",
      rating: 4,
      reviews: 56,
      discount: 20,
    },
    {
      id: 4,
      name: "USB-C Power Bank",
      price: 39.99,
      image: "https://via.placeholder.com/300x300?text=Powerbank",
      category: "Accessories",
      rating: 5,
      reviews: 203,
      discount: 0,
      isNew: true,
    },
  ];

  const categories = [
    { name: "Electronics", icon: "📱" },
    { name: "Fashion", icon: "👗" },
    { name: "Home & Garden", icon: "🏠" },
    { name: "Sports", icon: "⚽" },
    { name: "Books", icon: "📚" },
    { name: "Beauty", icon: "💄" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              Discover Premium Products
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Explore our curated collection of high-quality items for your
              lifestyle
            </p>
            <div className="flex gap-4">
              <button className="btn-primary">Shop Now</button>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>

          {/* Featured Products Showcase */}
          <div className="flex-1">
            <div className="grid grid-cols-2 gap-4">
              {/* Large Featured Product */}
              <div className="col-span-2 relative overflow-hidden rounded-2xl group">
                <div className="bg-gradient-to-br from-gray-200 to-gray-400 h-64 md:h-72 flex items-center justify-center relative">
                  <div className="absolute inset-0 opacity-20 bg-pattern"></div>
                  <div className="text-center relative z-10">
                    <div className="text-6xl mb-3">⌚</div>
                    <h3 className="text-2xl font-bold text-black">
                      Premium Watch
                    </h3>
                    <p className="text-gray-800 font-semibold mt-2">$299.99</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -35%
                  </div>
                </div>
              </div>

              {/* Small Featured Products */}
              <div className="relative overflow-hidden rounded-xl group bg-gradient-to-br from-gray-700 to-gray-900 p-6 h-40 flex flex-col justify-between">
                <div className="text-3xl">💎</div>
                <div>
                  <h4 className="font-bold text-sm text-white">
                    Luxury Jewelry
                  </h4>
                  <p className="text-gray-300 text-xs font-semibold">$149.99</p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl group bg-gradient-to-br from-gray-700 to-gray-900 p-6 h-40 flex flex-col justify-between">
                <div className="text-3xl">🎧</div>
                <div>
                  <h4 className="font-bold text-sm text-white">Audio Pro</h4>
                  <p className="text-gray-300 text-xs font-semibold">$199.99</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative">
            <Search className="absolute left-4 top-4 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="p-6 text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl hover:from-gray-100 hover:to-gray-200 cursor-pointer transition group"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition">
                  {cat.icon}
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-black">
                  {cat.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="section-title">Best Sellers</h2>
              <p className="section-subtitle">Our most popular products</p>
            </div>
            <a
              href="/shop"
              className="flex items-center gap-2 text-black font-semibold hover:gap-4 transition"
            >
              View All <ChevronRight size={20} />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 md:p-12 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  Exclusive Offer
                </h3>
                <p className="text-lg text-gray-300">
                  Get up to 50% off on selected items. Limited time only!
                </p>
              </div>
              <button className="px-8 py-3 bg-white text-black rounded-lg font-bold hover:bg-gray-200 transition whitespace-nowrap">
                Shop Sale
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="font-bold text-lg mb-2">Free Shipping</h3>
              <p className="text-gray-600">
                On orders over $50. Fast delivery to your doorstep.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
              <p className="text-gray-600">
                100% secure transactions. Your data is protected.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">↩️</div>
              <h3 className="font-bold text-lg mb-2">Easy Returns</h3>
              <p className="text-gray-600">
                30-day money-back guarantee. No questions asked.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
