import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiryType: "Product Enquiry",
    product: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      enquiryType: "Product Enquiry",
      product: "",
      service: "",
      message: "",
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const products = [
    "Carpet Rugs",
    "Door Mats",
    "PVC Rolls",
    "Vinyl Flooring",
    "Wall to Wall Carpet",
  ];

  const services = ["Carpeting", "Vinyl & Flooring", "Installation"];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      {/* <section className="bg-gray-900 text-white py-20 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-400 uppercase tracking-widest font-bold mb-4">
            Get In Touch
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
            Contact <span className="text-yellow-400">Quality Lines</span>
          </h1>
        </div>
      </section> */}
      <section className="bg-gray-900 text-white py-10 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-400 uppercase tracking-widest font-bold mb-2">
            Get In Touch
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
            Contact <span className="text-yellow-400">Quality Lines</span>
          </h1>
        </div>
      </section>

      {/* =====================================================
          INTRODUCTION
      ====================================================== */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
            We're Here to Help
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Let's Discuss Your Flooring Requirements
          </h2>
        </div>
      </section>

      {/* =====================================================
          CONTACT INFORMATION + FORM
      ====================================================== */}
      <section className="pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* =================================================
                CONTACT INFORMATION
            ================================================== */}
            <div className="lg:col-span-2 bg-gray-900 text-white rounded-3xl p-8 md:p-10">
              <p className="text-yellow-400 uppercase tracking-widest font-bold mb-3">
                Contact Information
              </p>

              <h2 className="text-3xl font-extrabold mb-6">
                We'd Love to Hear From You
              </h2>

              <p className="text-gray-300 leading-relaxed mb-10">
                Have a question about our products or services? Contact us
                today. Our team will be happy to discuss your requirements and
                help you choose the right flooring solution.
              </p>

              {/* Phone */}
              <div className="flex items-start gap-5 mb-7">
                <div className="w-12 h-12 bg-yellow-400 text-gray-900 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaPhoneAlt />
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-1">Phone</h3>

                  <p className="text-gray-400">+966 55 654 3252</p>

                  <p className="text-gray-400">Saturday - Sunday</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-5 mb-7">
                <div className="w-12 h-12 bg-yellow-400 text-gray-900 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaEnvelope />
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-1">Email</h3>

                  <p className="text-gray-400 break-all">
                    info@qualityliness.com
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-5 mb-7">
                <div className="w-12 h-12 bg-yellow-400 text-gray-900 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-1">Address</h3>

                  <p className="text-gray-400 leading-relaxed">
                    Al- Khumra, Al-Suroria
                    <br />
                    Jeddah
                    <br />
                    Saudi Arabia
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-yellow-400 text-gray-900 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaClock />
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-1">Business Hours</h3>

                  <p className="text-gray-400">Monday - Saturday</p>

                  <p className="text-gray-400">9:00 AM - 6:00 PM</p>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/966556543252?text=${encodeURIComponent(
                  "Hello Quality Lines, I need some enquiry on your products",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 w-full inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white py-4 rounded-full font-bold transition-all"
              >
                <FaWhatsapp className="text-xl" />
                Chat With Us on WhatsApp
              </a>
            </div>

            {/* =================================================
                CONTACT FORM
            ================================================== */}
            <div className="lg:col-span-3 bg-gray-50 rounded-3xl p-8 md:p-10">
              <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
                Send Us a Message
              </p>

              <h2 className="text-3xl font-extrabold text-gray-900 mb-8">
                How Can We Help You?
              </h2>

              {/* Success Message */}
              {submitted && (
                <div className="mb-6 p-4 bg-green-100 border border-green-300 text-green-800 rounded-xl flex items-center gap-3">
                  <FaCheckCircle />
                  <span>
                    Thank you! Your enquiry has been submitted successfully.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email */}
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>

                {/* Enquiry Type */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Enquiry Type *
                  </label>

                  <select
                    name="enquiryType"
                    value={formData.enquiryType}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    <option value="Product Enquiry">Product Enquiry</option>

                    <option value="Service Enquiry">Service Enquiry</option>

                    <option value="General Enquiry">General Enquiry</option>

                    <option value="Installation Enquiry">
                      Installation Enquiry
                    </option>
                  </select>
                </div>

                {/* Product */}
                {formData.enquiryType === "Product Enquiry" && (
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Select Product
                    </label>

                    <select
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    >
                      <option value="">Select a product</option>

                      {products.map((product, index) => (
                        <option key={index} value={product}>
                          {product}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Service */}
                {(formData.enquiryType === "Service Enquiry" ||
                  formData.enquiryType === "Installation Enquiry") && (
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Select Service
                    </label>

                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    >
                      <option value="">Select a service</option>

                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Your Message *
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    rows="6"
                    required
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-yellow-400 hover:text-gray-900 text-white py-4 rounded-full font-bold text-lg transition-all duration-300"
                >
                  Send Enquiry
                  <FaArrowRight />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PRODUCTS & SERVICES ENQUIRY
      ====================================================== */}
      <section className="py-20 bg-gray-50 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
              What We Offer
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">
              Products & Services
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              Quality Lines provides a wide range of flooring products and
              professional services. Contact us to discuss your requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Products */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm">
              <h3 className="text-2xl font-extrabold text-gray-900 mb-6">
                Our Products
              </h3>

              <div className="space-y-4">
                {products.map((product, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <FaCheckCircle className="text-yellow-500" />

                    <span className="font-semibold text-gray-700">
                      {product}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-3 text-gray-900 font-bold hover:text-yellow-500 transition-colors"
              >
                Explore Products
                <FaArrowRight />
              </Link>
            </div>

            {/* Services */}
            <div className="bg-gray-900 text-white rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl font-extrabold mb-6">Our Services</h3>

              <div className="space-y-4">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <FaCheckCircle className="text-yellow-400" />

                    <span className="font-semibold text-gray-200">
                      {service}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-3 text-yellow-400 font-bold hover:text-yellow-300 transition-colors"
              >
                Explore Services
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA SECTION
      ====================================================== */}
      <section className="py-20 bg-yellow-400 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Ready to Transform Your Space?
          </h2>

          <p className="text-lg md:text-xl text-gray-800 leading-relaxed mb-8">
            Contact Quality Lines today for quality Carpet Rugs, Door Mats, PVC
            Rolls, Vinyl Flooring, Wall to Wall Carpet, Carpeting, Flooring, and
            Professional Installation services.
          </p>

          <a
            href="tel:+966556543252"
            className="inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-9 py-4 rounded-full font-bold text-lg transition-all"
          >
            <FaPhoneAlt />
            Call Us Today
          </a>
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
                Quality Lines provides quality flooring products and
                professional flooring services for homes, offices, hotels,
                commercial spaces, and more.
              </p>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">Products</h4>

              <ul className="space-y-3 text-gray-400">
                <li>Carpet Rugs</li>
                <li>Door Mats</li>
                <li>PVC Rolls</li>
                <li>Vinyl Flooring</li>
                <li>Wall to Wall Carpet</li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">Services</h4>

              <ul className="space-y-3 text-gray-400">
                <li>Carpeting</li>
                <li>Vinyl & Flooring</li>
                <li>Installation</li>
              </ul>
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
