import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle, FaPhoneAlt } from "react-icons/fa";

export default function About() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* ================= HERO / PAGE HEADER ================= */}
      <section className="bg-gray-900 text-white py-20 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-400 uppercase tracking-widest font-bold mb-4">
            About Quality Lines
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
            Quality Products & Flooring Solutions
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Welcome to Quality Lines, your trusted destination for quality
            flooring products and professional flooring services.
          </p>
        </div>
      </section>

      {/* ================= ABOUT US ================= */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            About Quality Lines
          </h2>

          <p className="text-gray-600 text-lg leading-8 mb-6">
            Quality Lines is a flooring products and services company dedicated
            to providing quality solutions for residential, commercial, office,
            hospitality, and other interior spaces. We understand that flooring
            plays an important role in the overall appearance, comfort, and
            functionality of any space.
          </p>

          <p className="text-gray-600 text-lg leading-8 mb-6">
            Our goal is to provide customers with a wide range of flooring
            products and professional services that meet different styles,
            requirements, and budgets. We focus on quality, reliability,
            attractive designs, and customer satisfaction.
          </p>

          <p className="text-gray-600 text-lg leading-8">
            Whether you are looking to refresh your home, improve your office,
            create an attractive commercial environment, or complete a larger
            flooring project, Quality Lines is ready to help you find the right
            solution for your space.
          </p>
        </div>
      </section>

      {/* ================= OUR PRODUCTS ================= */}
      <section className="py-16 bg-gray-50 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
            Our Products
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-7">
            Quality Flooring Products
          </h2>

          <p className="text-gray-600 text-lg leading-8 mb-8">
            At Quality Lines, we deal in a variety of flooring and interior
            products designed to provide style, comfort, durability, and
            practical solutions for different environments. Our product range
            includes Carpet Rugs, Door Mats, PVC Rolls, Vinyl Flooring, and Wall
            to Wall Carpet.
          </p>
        </div>
      </section>

      {/* ================= OUR SERVICES ================= */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
            Our Services
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-7">
            Professional Flooring Services
          </h2>

          <p className="text-gray-600 text-lg leading-8 mb-8">
            In addition to supplying flooring products, Quality Lines also
            provides professional services to help customers complete their
            flooring projects. Our services include Carpeting, Vinyl & Flooring,
            and Installation.
          </p>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-16 bg-gray-900 text-white px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-yellow-400 uppercase tracking-widest font-bold mb-3">
            Why Quality Lines
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold mb-7">
            Why Choose Quality Lines?
          </h2>

          <p className="text-gray-300 text-lg leading-8 mb-8">
            At Quality Lines, we believe that customers deserve quality
            products, dependable service, and a positive experience. We work to
            understand the needs of every customer and provide flooring
            solutions that combine quality, style, functionality, and value.
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              "Quality Products",
              "Wide Range of Flooring Solutions",
              "Competitive Prices",
              "Professional Services",
              "Reliable Installation",
              "Customer Satisfaction",
              "Modern Designs",
              "Attention to Detail",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-gray-800 p-5 rounded-xl"
              >
                <FaCheckCircle className="text-yellow-400 flex-shrink-0" />

                <span className="font-semibold text-gray-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OUR COMMITMENT ================= */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Our Commitment
          </h2>

          <p className="text-gray-600 text-lg leading-8 mb-6">
            Our commitment at Quality Lines is to provide customers with
            flooring products and services that meet their expectations. We
            believe that every project is unique, and we take the time to
            understand the requirements of our customers before recommending
            suitable solutions.
          </p>

          <p className="text-gray-600 text-lg leading-8 mb-6">
            From Carpet Rugs and Door Mats to PVC Rolls, Vinyl Flooring, and
            Wall to Wall Carpet, we aim to offer products that help customers
            create attractive and comfortable spaces.
          </p>

          <p className="text-gray-600 text-lg leading-8">
            Through our Carpeting, Vinyl & Flooring, and Installation services,
            we support customers throughout their flooring journey. Our focus
            remains on quality, professionalism, reliability, and customer
            satisfaction.
          </p>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-16 bg-yellow-400 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
            Looking for the Right Flooring Solution?
          </h2>

          <p className="text-lg text-gray-800 leading-relaxed mb-8">
            Whether you need Carpet Rugs, Door Mats, PVC Rolls, Vinyl Flooring,
            Wall to Wall Carpet, or professional flooring services, Quality
            Lines is here to help you find the right solution for your space.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-bold transition-all"
            >
              View Products
              <FaArrowRight />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-full font-bold transition-all"
            >
              <FaPhoneAlt />
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-950 text-gray-300 px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-4">
                Quality <span className="text-yellow-400">Lines</span>
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Quality Lines provides quality flooring products and
                professional flooring services for residential and commercial
                spaces.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-4">
                Our Products
              </h4>

              <ul className="space-y-2 text-gray-400">
                <li>Carpet Rugs</li>
                <li>Door Mats</li>
                <li>PVC Rolls</li>
                <li>Vinyl Flooring</li>
                <li>Wall to Wall Carpet</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-lg mb-4">
                Our Services
              </h4>

              <ul className="space-y-2 text-gray-400">
                <li>Carpeting</li>
                <li>Vinyl & Flooring</li>
                <li>Installation</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-6 text-center">
            <p className="text-gray-500">
              © {new Date().getFullYear()} Quality Lines. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
