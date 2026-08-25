import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(savedWishlist);
  }, []);

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter(
      (item) => item.id !== id
    );

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 px-6">
        <h1 className="text-4xl font-bold mb-4">
          Your Wishlist is Empty
        </h1>

        <p className="text-gray-600 mb-8 text-center">
          Save your favorite Luxe Threads pieces here.
        </p>

        <Link
          to="/new-arrivals"
          className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Explore New Arrivals
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-8 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.4em] text-sm text-gray-500 mb-3">
            Your Favorites
          </p>

          <h1 className="text-5xl font-serif font-bold">
            My Wishlist
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-md"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-80 object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-semibold mb-2">
                  {product.name}
                </h2>

                <p className="text-gray-600 mb-5">
                  ${product.price}
                </p>

                <div className="flex gap-3">
                  <Link
                    to={`/product/${product.id}`}
                    className="flex-1 text-center bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
                  >
                    View
                  </Link>

                  <button
                    onClick={() =>
                      removeFromWishlist(product.id)
                    }
                    className="border border-red-500 text-red-500 px-4 rounded-lg hover:bg-red-50 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}