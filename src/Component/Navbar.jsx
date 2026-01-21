import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-blue-600">PFMS</h1>

        <ul className="hidden md:flex space-x-8 text-gray-600">
          <li><Link to="/">Home</Link></li>
          <li>Features</li>
          <li>Dashboard</li>
        </ul>

        {/* Login Button */}
        <Link
          to="/login"
          className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Login
        </Link>

        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white">
          <ul className="flex flex-col items-center space-y-4 py-6">
            <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded">
              Login
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

