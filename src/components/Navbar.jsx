import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const location = useLocation();

  return (
    <nav className="w-full bg-blue-900 text-white p-4 flex justify-between px-10 fixed top-0 z-50 shadow-md">
      <h1 className="text-xl font-semibold">My Portfolio</h1>
      <div className="flex gap-6">
        <Link
          to="/"
          className={`hover:text-gray-200 ${
            location.pathname === "/" ? "font-bold text-white" : ""
          }`}
        >
          Home
        </Link>

        <Link
          to="/projects"
          className={`hover:text-gray-200 ${
            location.pathname === "/projects" ? "font-bold text-white" : ""
          }`}
        >
          Projects
        </Link>

        <Link
          to="/contact"
          className={`hover:text-gray-200 ${
            location.pathname === "/contact" ? "font-bold text-white" : ""
          }`}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}
