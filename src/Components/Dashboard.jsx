import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import { FaBars, FaHome, FaUsers } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import { MdPets, MdCreateNewFolder } from "react-icons/md";
import { CiSquareQuestion } from "react-icons/ci";
import { BiDonateHeart } from "react-icons/bi";

const Dashboard = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "bg-yellow-400 text-black font-semibold rounded-lg px-4 py-2 block flex items-center gap-x-2"
      : "text-white hover:bg-blue-600 rounded-lg px-4 py-2 block flex items-center gap-x-2";

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-blue-500 text-white p-6 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 w-64 z-20`}
      >
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        {/* Sidebar Links */}
        <nav className="flex flex-col gap-4">
          <NavLink to="profile" className={navLinkClass}>
            <FaUsers /> User Profile
          </NavLink>
          <NavLink to="addblog" className={navLinkClass}>
            <IoMdAdd /> Add a Blog
          </NavLink>
          <NavLink to="/" className={navLinkClass}>
            <FaHome /> Home
          </NavLink>
        </nav>
      </aside>

      {/* Mobile Hamburger */}
      <button
        className="fixed top-4 left-4 z-30 text-white bg-blue-500 p-2 rounded md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FaBars />
      </button>

      {/* Main content */}
      <main className="flex-1 p-6 ml-0 md:ml-64">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
