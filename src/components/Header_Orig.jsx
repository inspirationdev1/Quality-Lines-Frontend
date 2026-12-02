import {
  FaSearch,
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

export default function Header_Orig() {
  const { currentUser } = useSelector((state) => state.user);

  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  // ============================================
  // COMPANY CONTACT DETAILS
  // ============================================

  const phoneNumber = "+966 55 654 3252";

  // WhatsApp number should not contain +, spaces, or -
  const whatsappNumber = "966556543252";

  // Company Location
  const location = "Al-Khumra, Al-Suroria, Jeddah, Saudi Arabia";

  // Google Maps Location
  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Al-Khumra,+Al-Suroria,+Jeddah,+Saudi+Arabia";

  // ============================================
  // SEARCH SUBMIT
  // ============================================

  const handleSubmit = (e) => {
    e.preventDefault();

    const urlParams = new URLSearchParams(window.location.search);

    urlParams.set("searchTerm", searchTerm);

    navigate(`/search?${urlParams.toString()}`);
  };

  // ============================================
  // GET SEARCH TERM FROM URL
  // ============================================

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);

    const searchTermFromUrl = urlParams.get("searchTerm");

    if (searchTermFromUrl) {
      setSearchTerm(searchTermFromUrl);
    }
  }, []);

  return (
    <header className="bg-slate-200 shadow-md sticky top-0 z-50">
      {/* =================================================
          HEADER MAIN CONTAINER
      ================================================== */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
        <div className="flex items-center justify-between gap-3">
          {/* =================================================
              LOGO
          ================================================== */}

          <Link to="/" className="flex-shrink-0">
            <img
              src="https://res.cloudinary.com/da3dxqer8/image/upload/v1785045541/Quality-Lines-Logo_we234n.png"
              alt="Quality Lines Logo"
              className="h-14 sm:h-16 md:h-20 lg:h-24 w-auto object-contain"
            />
          </Link>

          {/* =================================================
              DESKTOP MENU
          ================================================== */}

          <ul className="hidden lg:flex items-center gap-6 text-slate-700 font-medium">
            <Link to="/">
              <li className="hover:text-blue-600 transition-colors">Home</li>
            </Link>

            <Link to="/products">
              <li className="hover:text-blue-600 transition-colors">
                Products
              </li>
            </Link>

            <Link to="/services">
              <li className="hover:text-blue-600 transition-colors">
                Services
              </li>
            </Link>

            <Link to="/about">
              <li className="hover:text-blue-600 transition-colors">About</li>
            </Link>

            <Link to="/contact">
              <li className="hover:text-blue-600 transition-colors">Contact</li>
            </Link>
          </ul>

          {/* =================================================
              PHONE + WHATSAPP + LOCATION + MOBILE MENU
          ================================================== */}

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center gap-2 bg-white hover:bg-blue-600 hover:text-white text-blue-600 px-3 sm:px-4 py-2 rounded-full shadow-sm transition-all duration-300"
              title={`Call ${phoneNumber}`}
            >
              <FaPhoneAlt className="text-base sm:text-lg" />

              <span className="hidden xl:inline text-sm font-semibold">
                {phoneNumber}
              </span>
            </a>

            {/* ===============================================
                WHATSAPP
            ================================================ */}

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello Quality Lines, I need some enquiry on your products",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-3 sm:px-4 py-2 rounded-full shadow-sm transition-all duration-300"
              title="Chat with us on WhatsApp"
            >
              <FaWhatsapp className="text-lg sm:text-xl" />

              {/* WhatsApp Text - Visible on XL */}
              <span className="hidden xl:inline text-sm font-semibold">
                WhatsApp
              </span>
            </a>

            {/* ===============================================
                LOCATION
            ================================================ */}

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 py-2 rounded-full shadow-sm transition-all duration-300"
              title={location}
            >
              <FaMapMarkerAlt className="text-base sm:text-lg" />

              {/* Location Text - Visible on XL */}
              <span className="hidden xl:inline text-sm font-semibold">
                Location
              </span>
            </a>

            <Link to="/profile">
              {currentUser ? (
                <img
                  className="rounded-full h-7 w-7
              object-cover"
                  src={currentUser.avatar}
                  alt=""
                />
              ) : (
                <li className="text-slate-700 hover:underline">Sign In</li>
              )}
            </Link>
            {/* ===============================================
                MOBILE MENU BUTTON
            ================================================ */}

            <button
              className="lg:hidden flex items-center justify-center text-xl sm:text-2xl text-slate-700 ml-1"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <FaBars />
            </button>
          </div>
        </div>
      </div>

      {/* =================================================
          MOBILE SIDEBAR
      ================================================== */}

      <div
        className={`fixed top-0 right-0 h-full w-72 sm:w-80 bg-white shadow-xl transform transition-transform duration-300 z-50 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* ===============================================
            SIDEBAR HEADER
        ================================================ */}

        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="font-bold text-lg text-gray-800">Quality Lines</h2>

          <button
            onClick={() => setMenuOpen(false)}
            className="text-2xl text-gray-700 hover:text-red-500 transition-colors"
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
        </div>

        {/* ===============================================
            MOBILE NAVIGATION
        ================================================ */}

        <ul className="flex flex-col text-lg">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <li className="px-6 py-4 hover:bg-slate-100 border-b">Home</li>
          </Link>

          <Link to="/products" onClick={() => setMenuOpen(false)}>
            <li className="px-6 py-4 hover:bg-slate-100 border-b">Products</li>
          </Link>

          <Link to="/services" onClick={() => setMenuOpen(false)}>
            <li className="px-6 py-4 hover:bg-slate-100 border-b">Services</li>
          </Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>
            <li className="px-6 py-4 hover:bg-slate-100 border-b">About</li>
          </Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            <li className="px-6 py-4 hover:bg-slate-100 border-b">Contact</li>
          </Link>
        </ul>

        {/* ===============================================
            MOBILE CONTACT OPTIONS
        ================================================ */}

        <div className="p-6 border-t mt-4">
          <p className="text-sm font-semibold text-gray-500 mb-4">Contact Us</p>

          {/* =============================================
              PHONE
          ============================================== */}

          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center gap-4 mb-4 p-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <FaPhoneAlt />
            </div>

            <div>
              <p className="text-sm text-gray-500">Call Us</p>

              <p className="font-semibold text-gray-800">{phoneNumber}</p>
            </div>
          </a>

          {/* =============================================
              WHATSAPP
          ============================================== */}

          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hello Quality Lines, I need some enquiry on your products",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 mb-4 p-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <FaWhatsapp className="text-xl" />
            </div>

            <div>
              <p className="text-sm text-gray-500">WhatsApp</p>

              <p className="font-semibold text-gray-800">Chat With Us</p>
            </div>
          </a>

          {/* =============================================
              LOCATION
          ============================================== */}

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
              <FaMapMarkerAlt />
            </div>

            <div>
              <p className="text-sm text-gray-500">Our Location</p>

              <p className="font-semibold text-gray-800">
                Jeddah, Saudi Arabia
              </p>
            </div>
          </a>

          <Link to="/profile">
            {currentUser ? (
              <img
                className="rounded-full h-7 w-7
              object-cover"
                src={currentUser.avatar}
                alt=""
              />
            ) : (
              <li className="text-slate-700 hover:underline">Sign In</li>
            )}
          </Link>
        </div>
      </div>

      {/* =================================================
          BACKGROUND OVERLAY
      ================================================== */}

      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </header>
  );
}
