import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">
      {/* Logo */}
      <h1 className="text-2xl font-bold tracking-wide">
        Luxe Threads
      </h1>

      {/* Navigation Links */}
      <ul className="flex gap-8">
        <li>
          <Link to="/" className="hover:text-yellow-400 transition">
            Home
          </Link>
        </li>

        <li>
          <Link to="/women" className="hover:text-yellow-400 transition">
            Women
          </Link>
        </li>

        <li>
          <Link to="/men" className="hover:text-yellow-400 transition">
            Men
          </Link>
        </li>

        <li>
          <Link to="/new-arrivals" className="hover:text-yellow-400 transition">
            New Arrivals
          </Link>
        </li>

        <li>
          <Link to="/wishlist" className="hover:text-yellow-400 transition">
            Wishlist
          </Link>
        </li>

        <li>
          <Link to="/cart" className="hover:text-yellow-400 transition">
            Cart
          </Link>
        </li>
      </ul>
    </nav>
  );
}