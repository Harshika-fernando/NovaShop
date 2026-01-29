import React, { useState } from "react";
import { Star, Heart, ShoppingBag, Share2 } from "react-feather";

export default function ProductCard({ product }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="card-product group">
      {/* Image Container */}
      <div className="relative h-64 bg-gray-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
        />
        {product.discount && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            -{product.discount}%
          </div>
        )}
        {product.isNew && (
          <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
            New
          </div>
        )}

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
          <button className="bg-white text-gray-900 p-3 rounded-full hover:bg-black hover:text-white transition">
            <ShoppingBag size={20} />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="bg-white text-gray-900 p-3 rounded-full hover:bg-black hover:text-white transition"
          >
            <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
          </button>
          <button className="bg-white text-gray-900 p-3 rounded-full hover:bg-black hover:text-white transition">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                fill={i < (product.rating || 4) ? "#c0c0c0" : "#d1d5db"}
                color={i < (product.rating || 4) ? "#c0c0c0" : "#d1d5db"}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">
            ({product.reviews || 0})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-bold text-gray-900">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Category */}
        <p className="text-xs text-gray-600 mb-3">{product.category}</p>

        {/* Add to Cart Button */}
        <button className="w-full btn-primary text-sm py-2">Add to Cart</button>
      </div>
    </div>
  );
}
