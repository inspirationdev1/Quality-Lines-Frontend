import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheckCircle,
  FaLayerGroup,
  FaTools,
  FaRulerCombined,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Services() {
  const services = [
    {
      title: "Carpeting",
      icon: <FaLayerGroup />,
      description:
        "Give your home, office, hotel, or commercial space a warm and elegant look with our quality carpeting solutions. We offer a wide range of carpets to suit different styles, spaces, and requirements.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
      features: [
        "Residential Carpeting",
        "Commercial Carpeting",
        "Wall-to-Wall Carpets",
        "Custom Carpet Solutions",
      ],
    },
    {
      title: "Vinyl & Flooring",
      icon: <FaRulerCombined />,
      description:
        "Enhance your interiors with durable and stylish vinyl and flooring solutions. Our flooring options are designed to provide an attractive appearance, long-lasting performance, and easy maintenance.",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
      features: [
        "Vinyl Flooring",
        "PVC Flooring Solutions",
        "Commercial Flooring",
        "Modern Flooring Designs",
      ],
    },
    {
      title: "Professional Installation",
      icon: <FaTools />,
      description:
        "Our professional installation service ensures that your carpets and flooring are installed correctly and efficiently. We focus on quality workmanship and attention to detail for a beautiful final result.",
      image:
        "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1000&q=85",
      features: [
        "Expert Installation",
        "Accurate Measurements",
        "Professional Finishing",
        "Clean & Efficient Service",
      ],
    },
  ];

  const benefits = [
    "High-quality materials",
    "Experienced installation team",
    "Professional workmanship",
    "Competitive pricing",
    "Wide range of flooring options",
    "Excellent customer service",
  ];

  const process = [
    {
      number: "01",
      title: "Consultation",
      description:
        "Tell us about your space, requirements, and preferred flooring style.",
    },
    {
      number: "02",
      title: "Site Assessment",
      description:
        "We evaluate your space and help you choose the right flooring solution.",
    },
    {
      number: "03",
      title: "Product Selection",
      description:
        "Choose from our wide range of carpets, vinyl, PVC, and flooring products.",
    },
    {
      number: "04",
      title: "Professional Installation",
      description:
        "Our team installs your selected flooring with care and attention to detail.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="relative min-h-[500px] flex items-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/65" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <p className="uppercase tracking-[4px] text-yellow-400 font-bold text-sm md:text-base mb-5">
              Professional Flooring Services
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Our <span className="text-yellow-400">Services</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8">
              From beautiful carpeting and modern vinyl flooring to professional
              installation, Quality Lines provides complete flooring solutions
              designed to transform your space.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-8 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105"
            >
              Get a Free Consultation
              <FaArrowRight />
            </Link>
          </div>
        </div>

        {/* Wave */}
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
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
            What We Do
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Complete Flooring Solutions for Your Space
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            At Quality Lines, we provide quality flooring products and
            professional services to help you create beautiful, comfortable, and
            functional spaces. Whether you need new carpeting, modern vinyl
            flooring, or expert installation, our team is here to help.
          </p>
        </div>
      </section>

      {/* =====================================================
          SERVICES CARDS
      ====================================================== */}
      <section className="pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all" />

                  {/* Icon */}
                  <div className="absolute bottom-5 left-6 w-16 h-16 bg-yellow-400 text-gray-900 rounded-2xl flex items-center justify-center text-2xl shadow-xl">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-4">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-7">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center gap-3"
                      >
                        <FaCheckCircle className="text-yellow-500 flex-shrink-0" />
                        <span className="text-gray-700 font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 font-bold text-gray-900 hover:text-yellow-500 transition-colors"
                  >
                    Enquire Now
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURED SERVICE - CARPETING
      ====================================================== */}
      <section className="py-20 bg-gray-50 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=85"
                alt="Quality carpet installation"
                className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
              />

              <div className="absolute -bottom-7 -right-4 md:right-8 bg-yellow-400 rounded-2xl p-6 shadow-xl">
                <p className="text-3xl font-extrabold text-gray-900">Quality</p>
                <p className="font-semibold text-gray-800">You Can Feel</p>
              </div>
            </div>

            {/* Content */}
            <div>
              <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
                Carpeting Services
              </p>

              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                Add Comfort and Style to Your{" "}
                <span className="text-yellow-500">Space</span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our carpeting services are perfect for homes, offices, hotels,
                showrooms, and commercial spaces. We help you select the right
                carpet based on your design preferences, space, and practical
                requirements.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                From elegant wall-to-wall carpeting to stylish carpet rugs, we
                provide solutions that enhance the look and comfort of your
                interiors.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Home & Residential",
                  "Office & Commercial",
                  "Hotels & Hospitality",
                  "Wall-to-Wall Carpeting",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm"
                  >
                    <FaCheckCircle className="text-yellow-500" />
                    <span className="font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          VINYL & FLOORING
      ====================================================== */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Content */}
            <div className="order-2 lg:order-1">
              <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
                Vinyl & Flooring
              </p>

              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                Modern Flooring for{" "}
                <span className="text-yellow-500">Modern Spaces</span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Upgrade your interiors with practical and stylish vinyl and
                flooring solutions. Our range is suitable for residential,
                office, retail, hospitality, and commercial environments.
              </p>

              <div className="space-y-4">
                {[
                  "Durable and long-lasting flooring",
                  "Easy to clean and maintain",
                  "Wide variety of designs and finishes",
                  "Suitable for residential and commercial spaces",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                      <FaCheckCircle className="text-gray-900" />
                    </div>

                    <span className="font-semibold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85"
                alt="Modern vinyl flooring"
                className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          INSTALLATION SERVICE
      ====================================================== */}
      <section className="py-20 bg-gray-900 text-white px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <div>
              <img
                src="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=85"
                alt="Professional flooring installation"
                className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
              />
            </div>

            {/* Content */}
            <div>
              <p className="text-yellow-400 uppercase tracking-widest font-bold mb-3">
                Professional Installation
              </p>

              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
                Installed With{" "}
                <span className="text-yellow-400">Precision</span>
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                A great flooring product deserves a great installation. Our
                professional installation service focuses on accurate
                measurements, careful preparation, quality workmanship, and
                clean finishing.
              </p>

              <div className="space-y-4">
                {[
                  "Professional installation team",
                  "Accurate measurements",
                  "Careful surface preparation",
                  "Clean and precise finishing",
                  "Attention to detail",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <FaCheckCircle className="text-yellow-400 text-xl" />
                    <span className="text-gray-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 px-8 py-4 rounded-full font-bold transition-all"
              >
                Book Installation
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US
      ====================================================== */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
              Why Quality Lines?
            </p>

            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
              Service You Can Trust
            </h2>

            <p className="text-gray-600 text-lg">
              We combine quality products, professional expertise, and
              customer-focused service to deliver flooring solutions you can
              depend on.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-yellow-50 transition-colors"
              >
                <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaCheckCircle className="text-gray-900 text-xl" />
                </div>

                <span className="font-bold text-gray-800">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          OUR PROCESS
      ====================================================== */}
      <section className="py-20 bg-gray-50 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-yellow-500 uppercase tracking-widest font-bold mb-3">
              Simple Process
            </p>

            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
              How We Work
            </h2>

            <p className="text-gray-600 text-lg">
              From your initial consultation to the final installation, we make
              the process simple and straightforward.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <div
                key={index}
                className="relative bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="text-5xl font-extrabold text-yellow-400 mb-5">
                  {step.number}
                </div>

                <h3 className="text-xl font-extrabold text-gray-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CALL TO ACTION
      ====================================================== */}
      <section className="py-20 bg-yellow-400 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Ready to Transform Your Space?
          </h2>

          <p className="text-lg md:text-xl text-gray-800 max-w-3xl mx-auto mb-8">
            Whether you need carpeting, vinyl and flooring solutions, or
            professional installation, Quality Lines is ready to help.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-9 py-4 rounded-full font-bold text-lg transition-all duration-300"
            >
              <FaPhoneAlt />
              Contact Us
            </Link>

            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-gray-900 px-9 py-4 rounded-full font-bold text-lg transition-all duration-300"
            >
              View Products
              <FaArrowRight />
            </Link>
          </div>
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
                Your trusted partner for quality carpets, vinyl flooring,
                flooring solutions, and professional installation services.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold text-lg mb-5">
                Our Services
              </h4>

              <ul className="space-y-3">
                <li>Carpeting</li>
                <li>Vinyl & Flooring</li>
                <li>Professional Installation</li>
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
                  <Link to="/services" className="hover:text-yellow-400">
                    Services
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
              <h4 className="text-white font-bold text-lg mb-5">
                Get in Touch
              </h4>

              <p className="text-gray-400 leading-relaxed mb-5">
                Need help choosing the right flooring solution? Contact our team
                today.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-yellow-400 font-bold hover:text-yellow-300"
              >
                Contact Us
                <FaArrowRight />
              </Link>
            </div>
          </div>

          {/* Copyright */}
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
