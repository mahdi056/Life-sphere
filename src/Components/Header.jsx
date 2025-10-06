import { useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import { HiMenu, HiX } from "react-icons/hi";
import { AuthContext } from "./Provider/AuthProvider";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {user, SignOut} = useContext(AuthContext);
  console.log(user?.email);
  console.log(user?.displayName);

  return (
    <header className="bg-blue-900 text-white shadow-md sticky top-0 z-50 mb-2">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      
        {/* Logo or Brand */}
        <div className="text-xl font-bold">LifeSphere</div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-x-6 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-semibold hover:text-yellow-400 transition ${isActive ? "underline text-yellow-400" : ""}`
            }
          >
            Home
          </NavLink>
            {
              user && user.emailVerified ? 
              (<NavLink
            to="/start"
            className={({ isActive }) =>
              `font-semibold hover:text-yellow-400 transition ${isActive ? "underline text-yellow-400" : ""}`
            }
          >
            Let's Start
          </NavLink>)
              :
              (<NavLink
            to="/login"
            className={({ isActive }) =>
              `font-semibold hover:text-yellow-400 transition ${isActive ? "underline" : ""}`
            }
          >
            Let's Start
          </NavLink>)
            }


          <NavLink
            to="/about"
            className={({ isActive }) =>
              `font-semibold hover:text-yellow-400 transition ${isActive ? "underline text-yellow-400" : ""}`
            }
          >
            About US
          </NavLink>

          
          <NavLink
            to="/blogs"
            className={({ isActive }) =>
              `font-semibold hover:text-yellow-400 transition ${isActive ? "underline text-yellow-400" : ""}`
            }
          >
            Blogs
          </NavLink>

          {
            user && user.emailVerified && 

            (<NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `font-semibold hover:text-yellow-400 transition ${isActive ? "underline text-yellow-400" : ""}`
            }
          >
            Dashboard
          </NavLink>)
          }

          {
  user && user.emailVerified 
  ? (
    <button
      onClick={SignOut} 
      className="btn btn-error btn-outline"
    >
      Logout
    </button>
  ) : (
    <Link to="/login">
      <button className="bg-yellow-500 text-gray-900 font-semibold px-4 py-2 rounded hover:bg-yellow-600 transition">
        Login
      </button>
    </Link>
  )
}
         

        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-900 px-6 pb-4">
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className="block py-2 font-semibold hover:text-yellow-400 transition"
          >
            Home
          </NavLink>

          {
            user && user.emailVerified ?
            ( <NavLink
            to="/start"
            onClick={() => setIsOpen(false)}
            className="block py-2 font-semibold hover:text-yellow-400 transition"
          >
            Let's Start
          </NavLink>)
            :
            ( <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className="block py-2 font-semibold hover:text-yellow-400 transition"
          >
            Let's Start
          </NavLink>)
          }
         
        
        {
          user && user.emailVerified ? 
          ( 
          <button 
          onClick={SignOut}
          className="btn btn-error">
            Logout
          </button>
          
        )
          :
          ( <Link to='/login'>
          <button className="w-full mt-2 bg-yellow-500 text-gray-900 font-semibold px-4 py-2 rounded hover:bg-yellow-600 transition">
            Login
          </button></Link>)
        }
        
        </div>
      )}
    </header>
  );
};

export default Header;
