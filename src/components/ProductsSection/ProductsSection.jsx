import React from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "../../pagesProducts"; // using your real data

export default function ProductsSection() {
  const featured = products.slice(1);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-extrabold text-slate-900">Our Products</h2>
        <button className="text-sm font-medium bg-white border border-green-200 text-green-700 px-4 py-2 rounded-lg shadow-sm hover:shadow-md">
          View all ({featured.length})
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-4 flex-wrap items-center mb-10">
        {["All", "Bundles", "Herbs", "Vegetables", "Fruits", "Supplies", "Flowers"].map((p) => (
          <button
            key={p}
            className="px-4 py-3 bg-white border border-slate-100 rounded-xl shadow-sm flex items-center gap-3 text-sm text-slate-700 hover:border-green-200"
          >
            <span className="w-5 h-5 rounded-md bg-green-50 grid place-items-center text-green-600 text-xs font-bold">{p[0]}</span>
            <span>{p}</span>
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((product, i) => (
          <motion.article
            key={product.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg relative"
          >
            {/* Favorite */}
            <button className="absolute top-4 right-4 bg-white border border-slate-100 rounded-full p-2 shadow-sm">
              <Heart size={16} />
            </button>

            {/* Image */}
            <div className="flex items-center justify-center h-60 sm:h-64 mb-6">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full object-contain"
                  style={{ filter: "drop-shadow(0 8px 18px rgba(20,20,20,0.06))" }}
                />
              ) : (
                <div className="w-32 h-32 bg-green-50 text-green-700 rounded-xl grid place-items-center text-2xl font-bold">
                  {product.name.split(" ")[1]}
                </div>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-1">
                <Star size={16} className="text-yellow-400" />
                <span className="text-sm font-medium text-slate-700">
                  {product.rating || "4.8"}
                </span>
              </div>
              <span className="text-sm text-slate-400">({product.reviews || 123})</span>
            </div>

            {/* Name */}
            <h3 className="text-base font-semibold text-slate-800 leading-snug mb-3">
              {product.name}
            </h3>

            {/* Features */}
            <div className="flex gap-2 flex-wrap mb-4">
              {product.features?.slice(0, 2).map((f, idx) => (
                <span key={idx} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md">
                  {f}
                </span>
              ))}
            </div>

            {/* Price + Add */}
            <div className="flex items-center justify-between mt-2">
              <div className="text-2xl font-extrabold text-slate-900">${product.price}</div>
              <button className="flex items-center gap-2 border border-green-100 text-green-700 px-3 py-2 rounded-lg hover:shadow-md">
                <ShoppingCart size={16} />
                <span className="text-sm font-medium">Add</span>
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
