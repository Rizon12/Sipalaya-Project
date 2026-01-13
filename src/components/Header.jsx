import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/courses", label: "Courses" },
    { to: "/about", label: "About Us" },
    { to: "/admission", label: "Admission" },
    { to: "/student", label: "Student Portal" },
    { to: "/instructor", label: "Instructor Portal" },
    { to: "/job", label: "Job Placement" },
    { to: "/blog", label: "Blog" },
    { to: "/testimonialsandreviews", label: "Testimonials" },
    { to: "/contact", label: "Contact Us" },
    { to: "/backend", label: "Admin Panel" },
  ];

  return (
    <header className="bg-gray-800 shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto flex flex-col items-center py-4 px-6">
        {/* Logo at the top center */}
        <NavLink to="/" className="mb-4">
          <img
            src="/logo.png"   // place your logo in public/logo.png
            alt="Sipalaya Info Tech Logo"
            className="h-12 w-auto"
          />
        </NavLink>

        {/* Navigation in one line */}
        <nav className="flex justify-center space-x-8 whitespace-nowrap">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-400 font-semibold border-b-2 border-yellow-400"
                  : "text-gray-200 hover:text-yellow-400"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;