import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaArrowRight,
  FaCheckCircle,
  FaPhoneAlt,
} from "react-icons/fa";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const products = [
    {
      id: 1,
      name: "Carpet Rugs",
      category: "Carpets",
      description:
        "Beautiful and comfortable carpet rugs available in a variety of colors, patterns, and designs to complement your interiors.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
      features: ["Elegant Designs", "Premium Quality", "Soft & Comfortable"],
    },
    {
      id: 2,
      name: "Door Mats",
      category: "Door Mats",
      description:
        "Stylish and durable door mats designed to keep your spaces clean while creating a welcoming entrance for your guests.",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85",
      features: ["Durable Material", "Easy to Clean", "Modern Designs"],
    },
    {
      id: 3,
      name: "PVC Rolls",
      category: "PVC Rolls",
      description:
        "High-quality PVC rolls suitable for homes, offices, commercial spaces, and other applications requiring durable flooring solutions.",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
      features: ["Strong & Durable", "Easy Maintenance", "Versatile Usage"],
    },
    {
      id: 4,
      name: "Vinyl Flooring",
      category: "Vinyl Flooring",
      description:
        "Practical and attractive vinyl flooring solutions offering durability, easy maintenance, and a wide range of beautiful finishes.",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
      features: ["Water Resistant", "Low Maintenance", "Stylish Finishes"],
    },
    {
      id: 5,
      name: "Wall to Wall Carpets",
      category: "Wall to Wall",
      description:
        "Transform your entire room with premium wall-to-wall carpets that provide warmth, comfort, and a sophisticated appearance.",
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85",
      features: ["Full Floor Coverage", "Premium Comfort", "Professional Look"],
    },
  ];

  // const categories = [
  //   "All",
  //   "Carpets",
  //   "Door Mats",
  //   "PVC Rolls",
  //   "Vinyl Flooring",
  //   "Wall to Wall",
  // ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const navigate = useNavigate();

  const openCatalog = () => {
    navigate("/catalog", {
      state: {
        title: "Quality Lines Catalog",
        pdfUrl:
          "https://res.cloudinary.com/da3dxqer8/image/upload/v1785171077/LEGACY_CHAIRS._llfmiz.pdf",
      },
    });
  };

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [contact, setContact] = useState(false);
  const params = useParams();
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/category/get`);
        const data = await res.json();
        console.log("data", data);
        if (data.success === false) {
          setError(true);
          setLoading(false);
          return;
        }
        setCategories(data);
        setLoading(false);
        setError(false);
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    };
    fetchCategory();
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="relative min-h-[480px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <p className="uppercase tracking-[4px] text-yellow-400 font-bold text-sm md:text-base mb-5">
              Quality Flooring Solutions
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Our <span className="text-yellow-400">Products</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl">
              Discover our wide range of quality carpets, rugs, door mats, PVC
              rolls, vinyl flooring, and wall-to-wall carpets designed to make
              your spaces beautiful, comfortable, and stylish.
            </p>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-16"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
          >
            <path
              fill="#ffffff"
              d="M0,70 C400,120 1000,0 1440,60 L1440,100 L0,100 Z"
            />
          </svg>
        </div>
      </section>

      {/* =====================================================
          INTRODUCTION
      ====================================================== */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
            Explore Our Collection
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Flooring Solutions for Every Space
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            At Quality Lines, we offer a carefully selected range of flooring
            and interior products. Whether you are furnishing a home, office,
            hotel, showroom, or commercial space, our products combine quality,
            style, durability, and value.
          </p>
        </div>
      </section>

      {/* =====================================================
          SEARCH & FILTER
      ====================================================== */}
      <section className="px-6 lg:px-8 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Search */}
          <div className="relative max-w-xl mx-auto mb-8">
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-full border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category._id}
                onClick={() => setActiveCategory(category.name)}
                className={`px-5 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category.name
                    ? "bg-yellow-400 text-gray-900 shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category?.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          PRODUCT CARDS
      ====================================================== */}
      <section className="py-16 bg-gray-50 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Image */}
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Category Badge */}
                    <div className="absolute top-5 left-5">
                      <span className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold shadow-md">
                        {product.category}
                      </span>
                    </div>

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-7">
                    <h3 className="text-2xl font-extrabold text-gray-900 mb-3">
                      {product.name}
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2 mb-7">
                      {product.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 text-sm font-medium text-gray-700"
                        >
                          <FaCheckCircle className="text-yellow-500" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Button */}
                    {/* <Link
                      to={`/products/${product.id}`}
                      className="w-full inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-yellow-400 hover:text-gray-900 text-white py-3.5 rounded-full font-bold transition-all duration-300"
                    > */}
                    {/* <Link
                      to={openCatalog}
                      className="w-full inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-yellow-400 hover:text-gray-900 text-white py-3.5 rounded-full font-bold transition-all duration-300"
                    >
                      View Catalog
                      <FaArrowRight />
                    </Link> */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full">
                      {/* Button */}
                      <button
                        onClick={openCatalog}
                        className="flex-1 w-full inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-yellow-400 hover:text-gray-900 text-white py-3.5 rounded-full font-bold transition-all duration-300"
                      >
                        View Catalog
                        <FaArrowRight />
                      </button>

                      {/* Link */}
                      <Link
                        to="/productslist"
                        state={{
                          title: "Quality Lines Catalog",
                          pdfUrl:
                            "https://res.cloudinary.com/da3dxqer8/image/upload/v1785171077/LEGACY_CHAIRS._llfmiz.pdf",
                        }}
                        className="flex-1 w-full inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-yellow-400 hover:text-gray-900 text-white py-3.5 rounded-full font-bold transition-all duration-300"
                      >
                        View Products
                        <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* No Products */
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                No Products Found
              </h3>

              <p className="text-gray-600">
                Try searching for another product or select a different
                category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          WHY QUALITY LINES
      ====================================================== */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
                alt="Quality flooring interior"
                className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
              />

              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
                <p className="font-bold text-gray-900 text-xl">
                  Quality Products. Beautiful Spaces.
                </p>
              </div>
            </div>

            {/* Content */}
            <div>
              <p className="text-yellow-500 font-bold uppercase tracking-widest mb-3">
                Why Choose Quality Lines?
              </p>

              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                Everything You Need for a{" "}
                <span className="text-yellow-500">Beautiful Floor</span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                We understand that every space is different. That's why we
                provide a diverse selection of products to suit different
                styles, requirements, and applications.
              </p>

              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  "High Quality Products",
                  "Competitive Prices",
                  "Wide Product Selection",
                  "Professional Service",
                  "Modern Designs",
                  "Customer Satisfaction",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl"
                  >
                    <FaCheckCircle className="text-yellow-500 flex-shrink-0" />
                    <span className="font-semibold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}
      <section className="bg-yellow-400 py-20 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Looking for the Perfect Flooring Solution?
          </h2>

          <p className="text-lg md:text-xl text-gray-800 max-w-3xl mx-auto mb-8">
            Contact Quality Lines today and let us help you find the right
            carpet, rug, door mat, PVC roll, vinyl flooring, or wall-to-wall
            carpet for your space.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-9 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105"
          >
            <FaPhoneAlt />
            Contact Us Today
          </Link>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ====================================================== */}
      <footer className="bg-gray-950 text-gray-300 px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-4">
                Quality <span className="text-yellow-400">Lines</span>
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Your trusted destination for quality carpets, rugs, door mats,
                PVC rolls, vinyl flooring, and wall-to-wall carpets.
              </p>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">
                Our Products
              </h4>

              <ul className="space-y-3">
                <li>Carpet Rugs</li>
                <li>Door Mats</li>
                <li>PVC Rolls</li>
                <li>Vinyl Flooring</li>
                <li>Wall to Wall Carpets</li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">Quick Links</h4>

              <ul className="space-y-3">
                <li>
                  <Link to="/" className="hover:text-yellow-400">
                    Home
                  </Link>
                </li>

                <li>
                  <Link to="/about" className="hover:text-yellow-400">
                    About Us
                  </Link>
                </li>

                <li>
                  <Link to="/products" className="hover:text-yellow-400">
                    Products
                  </Link>
                </li>

                <li>
                  <Link to="/contact" className="hover:text-yellow-400">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">Contact Us</h4>

              <p className="text-gray-400 mb-3">
                Have questions about our products? Our team is ready to help.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-yellow-400 font-bold hover:text-yellow-300"
              >
                Get in Touch
                <FaArrowRight />
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
            <p>
              © {new Date().getFullYear()} Quality Lines. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
