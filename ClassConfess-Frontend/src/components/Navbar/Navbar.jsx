import { UserCircleIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logoutUser } from "../../Utility/auth.util";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const userDetail = JSON.parse(localStorage.getItem('user'));

  const handleLogoClick = () => navigate("/home");

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Post", path: "/post" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <div
            className="flex-shrink-0 flex items-center text-pink-400 font-bold text-xl cursor-pointer hover:text-pink-300 transition"
            onClick={handleLogoClick}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-2 text-pink-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M8 10h.01M12 10h.01M16 10h.01M21 16v-2a4 4 0 00-3-3.87V7a4 4 0 10-8 0v3.13A4 4 0 003 14v2m18 0H3" />
            </svg>
            ClassConfess
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6 relative">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-white hover:text-cyan-400 font-medium transition relative pb-1`}
              >
                {link.name}
                {/* Animated Gradient Underline */}
                <span
                  className={`absolute left-0 bottom-0 w-full h-1 rounded-full transition-all duration-300 
                    ${location.pathname === link.path
                      ? "bg-gradient-to-r from-pink-400 via-fuchsia-500 to-purple-400 scale-x-100"
                      : "bg-transparent scale-x-0"} 
                  `}
                  style={{ transformOrigin: "left" }}
                />
              </Link>
            ))}
          </div>

          {/* User Section */}
          <div className="hidden md:flex items-center relative group">
            {userDetail ? (
              <>
                <span className="text-white font-medium mx-5">{userDetail.name}</span>
                <button className="p-2 rounded-full bg-cyan-500 hover:bg-cyan-600 text-white transition">
                  <UserCircleIcon className="h-6 w-6" />
                </button>
                {/* Dropdown */}
                <div className="absolute right-0 mt-2 w-36 bg-purple-900 border border-purple-700 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform translate-y-2 transition-all duration-200 invisible group-hover:visible">
                  <Link
                    to="/profile"
                    className="block w-full text-left px-4 py-2 text-white hover:bg-purple-800 transition rounded-t-lg"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={logoutUser}
                    className="block w-full text-left px-4 py-2 text-red-400 hover:text-white hover:bg-purple-800 transition rounded-b-lg"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => navigate("/login")} className="text-white hover:text-cyan-400 font-medium transition">Login</button>
                <button onClick={() => navigate("/signup")} className="text-white hover:text-pink-400 font-medium transition">Sign Up</button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-cyan-400 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-2 pb-3 space-y-2 bg-purple-900 rounded-xl shadow-lg px-3 py-2">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block text-white hover:text-cyan-400 font-medium transition`}
              >
                {link.name}
              </Link>
            ))}
            {userDetail ? (
              <button
                onClick={() => { logoutUser(); setIsMenuOpen(false); }}
                className="block w-full text-left text-red-400 hover:text-white hover:bg-purple-800 px-3 py-2 rounded-lg transition"
              >
                Logout
              </button>
            ) : (
              <>
                <button onClick={() => { navigate("/login"); setIsMenuOpen(false); }} className="block w-full text-left text-white hover:text-cyan-400 px-3 py-2 rounded-lg transition">Login</button>
                <button onClick={() => { navigate("/signup"); setIsMenuOpen(false); }} className="block w-full text-left text-white hover:text-pink-400 px-3 py-2 rounded-lg transition">Sign Up</button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
