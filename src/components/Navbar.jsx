import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <div className="bg-gray-800 flex justify-center items-center gap-15 px-15 py-4 text-white text-lg shadow-md">
            <NavLink to="/"> Home </NavLink>
            <NavLink to="/Product Detail "> Product Detail  </NavLink>
            <NavLink to="/Shopping Cart "> Shopping Cart </NavLink>
            </div>
  )
}

export default Navbar