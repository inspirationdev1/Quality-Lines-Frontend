import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaStar,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Home() {
  // ================= PRODUCTS =================
  const products = [
    {
      title: "Carpets",
      description:
        "Transform your rooms with stylish, comfortable, and high-quality carpets designed to enhance your space.",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Rugs",
      description:
        "Add warmth, elegance, and personality to your home with our beautiful collection of rugs.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Door Mats",
      description:
        "Welcome your guests in style with durable and attractive door mats made for everyday use.",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // ================= FEATURES =================
  const features = [
    "High-quality products",
    "Competitive prices",
    "Wide range of designs",
    "Excellent customer service",
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-gray-800">
      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="relative min-h-[560px] sm:min-h-[600px] lg:min-h-[650px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12 xl:px-8">
          <div className="max-w-4xl text-white">
            {/* Small Heading */}
            <p className="uppercase tracking-[2px] sm:tracking-[4px] text-xs sm:text-sm md:text-base font-semibold mb-4 sm:mb-5 text-yellow-300">
              Quality • Comfort • Style
            </p>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-5 sm:mb-6">
              Welcome to <span className="text-yellow-300">Quality Lines</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-100 leading-relaxed mb-7 sm:mb-8 max-w-3xl">
              We make your floors look fabulous! Discover beautiful carpets,
              stylish rugs, and practical door mats designed to bring comfort
              and elegance to every space.
            </p>

            {/* Buttons */}
            <div className="flex flex-col xs:flex-row sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                to="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Explore Products
                <FaArrowRight />
              </Link>

              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold px-7 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg
            className="w-full h-12 sm:h-16 md:h-20"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path
              fill="#ffffff"
              d="M0,80 C360,140 1080,0 1440,70 L1440,120 L0,120 Z"
            />
          </svg>
        </div>
      </section>

      {/* =====================================================
          INTRO SECTION
      ====================================================== */}
      <section className="py-14 sm:py-16 md:py-20 lg:py-24 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-14 lg:gap-16 items-center">
            {/* ================= IMAGE ================= */}
            <div className="relative w-full">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
                alt="Beautiful modern interior with quality flooring"
                className="w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] object-cover rounded-2xl sm:rounded-3xl shadow-2xl"
              />

              {/* Quality Badge */}
              <div className="absolute -bottom-5 right-3 sm:-bottom-6 sm:right-5 md:-bottom-8 md:right-8 bg-yellow-400 px-5 py-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-xl">
                <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
                  Quality
                </p>

                <p className="text-sm sm:text-base font-semibold text-gray-800">
                  You Can Feel
                </p>
              </div>
            </div>

            {/* ================= CONTENT ================= */}
            <div className="pt-5 lg:pt-0">
              <p className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-3">
                Why Quality Lines?
              </p>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                Beautiful Floors Begin With{" "}
                <span className="text-yellow-500">Quality Products</span>
              </h2>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                At Quality Lines, we believe your floors deserve the very best.
                Whether you're refreshing your home, decorating a new space, or
                simply looking for that perfect finishing touch, we have
                products to suit your style and needs.
              </p>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8">
                From luxurious carpets to elegant rugs and practical door mats,
                we bring together quality, style, affordability, and excellent
                customer service under one roof.
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-gray-800 font-semibold"
                  >
                    <FaCheckCircle className="text-yellow-500 text-xl flex-shrink-0" />

                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-yellow-500 hover:text-gray-900 text-white px-7 py-4 rounded-full font-bold transition-all duration-300"
              >
                Discover More
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PRODUCTS SECTION
      ====================================================== */}
      <section className="py-14 sm:py-16 md:py-20 lg:py-24 bg-gray-50 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-14">
            <p className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-3">
              Our Collection
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-5">
              Find the Perfect Flooring Solution
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Explore our range of quality products designed to make your
              interiors more beautiful, comfortable, and welcoming.
            </p>
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-56 sm:h-64 md:h-72">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <h3 className="absolute bottom-5 left-5 sm:left-6 text-2xl sm:text-3xl font-bold text-white">
                    {product.title}
                  </h3>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7">
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 font-bold text-gray-900 hover:text-yellow-500 transition-colors"
                  >
                    View Collection
                    <FaArrowRight className="text-sm" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US SECTION
      ====================================================== */}
      <section className="py-14 sm:py-16 md:py-20 lg:py-24 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-900 rounded-2xl sm:rounded-[2rem] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* ================= LEFT CONTENT ================= */}
              <div className="p-7 sm:p-10 md:p-12 lg:p-16 text-white">
                <p className="text-yellow-400 font-bold uppercase tracking-widest text-sm mb-4">
                  Our Promise
                </p>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-6">
                  Quality You Can See.
                  <br className="hidden sm:block" />
                  Comfort You Can Feel.
                </h2>

                <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
                  We are committed to providing products that combine
                  outstanding quality with great value. Our goal is simple — to
                  help you create spaces that look beautiful and feel
                  comfortable.
                </p>

                {/* Rating */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8">
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className="text-yellow-400 text-lg sm:text-xl"
                      />
                    ))}
                  </div>

                  <span className="text-gray-300 text-sm sm:text-base">
                    Quality & Customer Satisfaction
                  </span>
                </div>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-8 py-4 rounded-full font-bold transition-all"
                >
                  Talk to Our Team
                  <FaArrowRight />
                </Link>
              </div>

              {/* ================= RIGHT IMAGE ================= */}
              <div className="h-[300px] sm:h-[400px] lg:h-auto lg:min-h-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
                  alt="Elegant interior flooring"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA SECTION
      ====================================================== */}
      <section className="py-14 sm:py-16 md:py-20 bg-yellow-400 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 sm:mb-6">
            Ready to Make Your Floors Fabulous?
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-800 max-w-2xl mx-auto mb-7 sm:mb-8 leading-relaxed">
            Find the perfect carpet, rug, or door mat for your home or business.
            Let Quality Lines help you create a space you love.
          </p>

          <Link
            to="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-8 sm:px-9 py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105"
          >
            Shop Our Products
            <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ====================================================== */}
      <footer className="bg-gray-950 text-gray-300 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-8 py-12 sm:py-14">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-4">
                Quality <span className="text-yellow-400">Lines</span>
              </h3>

              <p className="leading-relaxed text-gray-400">
                Making your floors look fabulous with quality carpets, rugs, and
                door mats at competitive prices.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">Quick Links</h4>

              <ul className="space-y-3">
                <li>
                  <Link
                    to="/"
                    className="hover:text-yellow-400 transition-colors"
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    to="/about"
                    className="hover:text-yellow-400 transition-colors"
                  >
                    About Us
                  </Link>
                </li>

                <li>
                  <Link
                    to="/products"
                    className="hover:text-yellow-400 transition-colors"
                  >
                    Products
                  </Link>
                </li>

                <li>
                  <Link
                    to="/services"
                    className="hover:text-yellow-400 transition-colors"
                  >
                    Services
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contact"
                    className="hover:text-yellow-400 transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">
                Our Products
              </h4>

              <ul className="space-y-3">
                <li>Carpets</li>
                <li>Rugs</li>
                <li>Door Mats</li>
                <li>Flooring Solutions</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">Contact Us</h4>

              <div className="space-y-4">
                <p className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-yellow-400 mt-1 flex-shrink-0" />

                  <span>
                    Al-Khumra, Al-Suroria,
                    <br />
                    Jeddah, Saudi Arabia
                  </span>
                </p>

                <p className="flex items-center gap-3">
                  <FaPhoneAlt className="text-yellow-400 flex-shrink-0" />

                  <span>+966 55 654 3252</span>
                </p>

                <p className="flex items-start gap-3 break-all">
                  <FaEnvelope className="text-yellow-400 mt-1 flex-shrink-0" />

                  <span>info@qualityliness.com</span>
                </p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 mt-10 sm:mt-12 pt-6 sm:pt-7 text-center text-gray-500">
            <p className="text-sm sm:text-base">
              © {new Date().getFullYear()} Quality Lines. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
