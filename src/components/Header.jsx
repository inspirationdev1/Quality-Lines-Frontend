import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";

export default function Header() {
  const { currentUser } = useSelector((state) => state.user);

  const [menuOpen, setMenuOpen] = useState(false);

  const locationPath = useLocation();

  const phoneNumber = "+966 55 654 3252";
  const phoneLink = "+966556543252";
  const whatsappNumber = "966556543252";

  const location = "Al-Khumra, Al-Suroria, Jeddah, Saudi Arabia";

  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Al-Khumra,+Al-Suroria,+Jeddah,+Saudi+Arabia";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Quality Lines, I need some enquiry on your products",
  )}`;

  useEffect(() => {
    setMenuOpen(false);
  }, [locationPath]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) =>
    path === "/"
      ? locationPath.pathname === "/"
      : locationPath.pathname.startsWith(path);

  const linkStyle = (path) =>
    `relative whitespace-nowrap py-2 transition-all duration-200 text-[17px] 2xl:text-[19px] ${
      isActive(path)
        ? "text-blue-700 font-bold"
        : "text-slate-700 hover:text-blue-700 font-bold"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* ================= DESKTOP / MAIN HEADER ================= */}

      <div className="w-full border-b border-slate-100">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-8">
          <div className="flex min-h-[85px] lg:min-h-[110px] items-center justify-between gap-3">
            {/* LOGO - LEFT */}

            <Link
              to="/"
              className="flex shrink-0 items-center justify-start"
              aria-label="Quality Lines Home"
            >
              <img
                src="https://res.cloudinary.com/da3dxqer8/image/upload/v1785045541/Quality-Lines-Logo_we234n.png"
                alt="Quality Lines Logo"
                className="h-16 sm:h-20 lg:h-[95px] w-auto max-w-[165px] sm:max-w-[210px] lg:max-w-[250px] object-contain object-left"
              />
            </Link>

            {/* DESKTOP NAVIGATION - CENTER */}

            <nav className="hidden xl:flex flex-1 justify-center items-center px-2">
              <ul className="flex items-center justify-center gap-5 2xl:gap-8 text-[17px] 2xl:text-[19px]">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className={linkStyle(item.path)}>
                      {item.name}

                      {isActive(item.path) && (
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-700 rounded-full" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* RIGHT SIDE ACTIONS */}

            <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
              {/* PHONE */}

              <a
                href={`tel:${phoneLink}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white px-3 py-2.5 transition-all duration-300 whitespace-nowrap"
                title={`Call ${phoneNumber}`}
              >
                <FaPhoneAlt className="text-base shrink-0" />

                <span className="hidden 2xl:inline text-sm font-bold whitespace-nowrap">
                  {phoneNumber}
                </span>
              </a>

              {/* WHATSAPP */}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-500 hover:bg-green-600 text-white px-3 py-2.5 transition-all duration-300 whitespace-nowrap"
                title="Chat with us on WhatsApp"
              >
                <FaWhatsapp className="text-xl shrink-0" />

                <span className="hidden 2xl:inline text-sm font-semibold">
                  WhatsApp
                </span>
              </a>

              {/* LOCATION */}

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-500 hover:bg-red-600 text-white px-3 py-2.5 transition-all duration-300 whitespace-nowrap"
                title={location}
              >
                <FaMapMarkerAlt className="text-base shrink-0" />

                <span className="hidden 2xl:inline text-sm font-semibold">
                  Location
                </span>
              </a>

              {/* SIGN IN / PROFILE */}

              <Link
                to="/profile"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-slate-900 hover:bg-blue-700 text-white px-3 sm:px-4 py-2.5 transition-all duration-300 whitespace-nowrap"
              >
                {currentUser ? (
                  <img
                    className="h-7 w-7 rounded-full object-cover"
                    src={currentUser.avatar}
                    alt="Profile"
                  />
                ) : (
                  <span className="text-sm font-semibold whitespace-nowrap">
                    Sign In
                  </span>
                )}
              </Link>

              {/* MOBILE / TABLET MENU BUTTON */}

              <button
                type="button"
                className="xl:hidden flex items-center justify-center h-10 w-10 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
              >
                <FaBars className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE SIDEBAR ================= */}

      {/* BACKDROP */}

      {menuOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-[2px] xl:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`fixed top-0 right-0 z-[70] h-[100dvh] w-[300px] sm:w-[350px] max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out xl:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* SIDEBAR HEADER */}

        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img
              src="https://res.cloudinary.com/da3dxqer8/image/upload/v1785045541/Quality-Lines-Logo_we234n.png"
              alt="Quality Lines Logo"
              className="h-12 w-auto max-w-[170px] object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center h-10 w-10 rounded-full bg-slate-100 text-slate-700 hover:bg-red-100 hover:text-red-600 transition-all"
            aria-label="Close menu"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        {/* MOBILE NAVIGATION */}

        <nav className="py-4">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center px-6 py-5 text-[18px] font-semibold border-b border-slate-100 transition-colors ${
                    isActive(item.path)
                      ? "bg-blue-50 text-blue-700 font-bold border-l-4 border-l-blue-700"
                      : "text-slate-700 font-medium hover:bg-slate-50"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CONTACT INFORMATION */}

        <div className="px-5 py-5 border-t border-slate-200">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
            Contact Us
          </h3>

          {/* PHONE */}

          <a
            href={`tel:${phoneLink}`}
            className="flex items-center gap-4 p-3 mb-2 rounded-xl hover:bg-blue-50 transition-colors"
          >
            <div className="flex items-center justify-center h-11 w-11 shrink-0 rounded-full bg-blue-100 text-blue-700">
              <FaPhoneAlt className="text-lg" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-slate-500">Call Us</p>

              <p className="text-sm font-bold text-slate-800 whitespace-nowrap">
                {phoneNumber}
              </p>
            </div>
          </a>

          {/* WHATSAPP */}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-3 mb-2 rounded-xl hover:bg-green-50 transition-colors"
          >
            <div className="flex items-center justify-center h-11 w-11 shrink-0 rounded-full bg-green-100 text-green-600">
              <FaWhatsapp className="text-xl" />
            </div>

            <div>
              <p className="text-xs text-slate-500">WhatsApp</p>

              <p className="text-sm font-bold text-slate-800">Chat With Us</p>
            </div>
          </a>

          {/* LOCATION */}

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-red-50 transition-colors"
          >
            <div className="flex items-center justify-center h-11 w-11 shrink-0 rounded-full bg-red-100 text-red-600">
              <FaMapMarkerAlt className="text-lg" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-slate-500">Our Location</p>

              <p className="text-sm font-bold text-slate-800">
                Jeddah, Saudi Arabia
              </p>
            </div>
          </a>

          {/* MOBILE SIGN IN */}

          <Link
            to="/profile"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full mt-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold transition-colors"
          >
            {currentUser ? (
              <>
                <img
                  src={currentUser.avatar}
                  alt="Profile"
                  className="h-7 w-7 rounded-full object-cover"
                />
                My Profile
              </>
            ) : (
              "Sign In"
            )}
          </Link>
        </div>
      </aside>
    </header>
  );
}
