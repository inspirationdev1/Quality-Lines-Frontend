import React, { useEffect, useState } from "react";

const products = [
  {
    id: 1,
    name: "Carpet Rugs",
    description:
      "Premium quality carpet rugs available in different colors and attractive designs.",
    price: 150,
    discountPrice: 120,
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Door Mats",
    description:
      "Durable and stylish door mats suitable for homes, offices, hotels, and commercial spaces.",
    price: 50,
    discountPrice: 35,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "PVC Rolls",
    description:
      "High-quality PVC rolls designed for durable and easy-to-maintain flooring solutions.",
    price: 200,
    discountPrice: 175,
    image:
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Vinyl Flooring",
    description:
      "Modern vinyl flooring with elegant designs, excellent durability, and easy maintenance.",
    price: 250,
    discountPrice: 220,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Wall to Wall Carpet",
    description:
      "Beautiful wall-to-wall carpets perfect for offices, hotels, homes, and commercial projects.",
    price: 500,
    discountPrice: 450,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Artificial Grass Carpet",
    description:
      "Premium artificial grass carpets suitable for indoor and outdoor decorative applications.",
    price: 300,
    discountPrice: 275,
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80",
  },
];

// useEffect(() => {
//   const fetchProductsListing = async () => {
//     try {
//       //"/api/auth/signin"
//       const res = await fetch("/api/listing/get?offer=true&limit=4");
//       const data = await res.json();
//       setOfferListings(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   fetchProductsListing();
// }, []);
const ProductsList = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products based on search text
  const filteredProducts = products.filter((product) => {
    const searchText = searchTerm.toLowerCase();

    return (
      product.name.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText)
    );
  });

  return (
    <section className="bg-gray-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <p className="text-yellow-500 font-bold uppercase tracking-wider">
            Our Products
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
            Explore Our Products
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Explore our premium collection of carpets, rugs, flooring, PVC
            rolls, and other flooring solutions.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            {/* Search Icon */}
            <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
                />
              </svg>
            </div>

            {/* Input */}
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-white border border-gray-300 rounded-full
              py-4 pl-14 pr-14 text-gray-900
              focus:outline-none focus:ring-2 focus:ring-yellow-400
              focus:border-yellow-400 shadow-sm"
            />

            {/* Clear Search */}
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2
                text-gray-400 hover:text-gray-900
                text-xl font-bold"
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {/* Search Result Count */}
          <p className="text-center text-gray-500 text-sm mt-4">
            {filteredProducts.length} product
            {filteredProducts.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Product Cards */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden
                shadow-md hover:shadow-2xl
                transition-all duration-300
                group"
              >
                {/* Product Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover
                    group-hover:scale-110
                    transition-transform duration-500"
                  />

                  {/* Sale Badge */}
                  {product.discountPrice < product.price && (
                    <span
                      className="absolute top-4 left-4
                      bg-yellow-400 text-gray-900
                      text-sm font-bold
                      px-4 py-2 rounded-full"
                    >
                      Sale
                    </span>
                  )}
                </div>

                {/* Product Content */}
                <div className="p-6">
                  {/* Product Name */}
                  <h2 className="text-xl font-bold text-gray-900 mb-3">
                    {product.name}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-6 min-h-[72px]">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-center gap-3 mt-5">
                    <span className="text-2xl font-bold text-gray-900">
                      ${product.discountPrice}
                    </span>

                    {product.discountPrice < product.price && (
                      <span className="text-lg text-gray-400 line-through">
                        ${product.price}
                      </span>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <button
                      className="w-full sm:w-1/2
                      bg-gray-900
                      hover:bg-yellow-400
                      hover:text-gray-900
                      text-white
                      py-3
                      rounded-full
                      font-semibold
                      transition-all duration-300"
                    >
                      View Details
                    </button>

                    <button
                      className="w-full sm:w-1/2
                      border-2 border-gray-900
                      hover:bg-gray-900
                      hover:text-white
                      text-gray-900
                      py-3
                      rounded-full
                      font-semibold
                      transition-all duration-300"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No Products Found */
          <div className="text-center py-20">
            <div className="text-6xl mb-5">🔍</div>

            <h2 className="text-2xl font-bold text-gray-900">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-3">
              We couldn't find any products matching "{searchTerm}".
            </p>

            <button
              onClick={() => setSearchTerm("")}
              className="mt-6
              bg-gray-900
              hover:bg-yellow-400
              hover:text-gray-900
              text-white
              px-6 py-3
              rounded-full
              font-semibold
              transition-all duration-300"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsList;
