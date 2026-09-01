import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortPrice, setSortPrice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNewArrivals();
  }, []);

  async function fetchNewArrivals() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("collection", "New Arrivals")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error fetching New Arrivals:", error);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  }

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortPrice === "low") {
        return Number(a.price) - Number(b.price);
      }

      if (sortPrice === "high") {
        return Number(b.price) - Number(a.price);
      }

      return 0;
    });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading New Arrivals...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      <div className="bg-gray-100 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4">
          New Arrivals
        </h1>

        <p className="text-gray-600 text-lg">
          Explore our latest luxury fashion arrivals.
        </p>
      </div>

      <section className="px-8 py-16">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

          <h2 className="text-3xl font-bold">
            Latest Collection
          </h2>

          <div className="flex flex-col sm:flex-row gap-3">

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 outline-none"
            />

            <select
              value={sortPrice}
              onChange={(e) => setSortPrice(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 outline-none"
            >
              <option value="">Sort by Price</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

            <button
              onClick={() => {
                setSearch("");
                setSortPrice("");
              }}
              className="bg-black text-white px-5 py-3 rounded-lg hover:bg-gray-800"
            >
              Clear Filters
            </button>

          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500">
            No new arrival products found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
              >

                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-80 object-cover"
                />

                <div className="p-5">

                  <h3 className="text-xl font-semibold mb-2">
                    {product.name}
                  </h3>

                  <p className="text-gray-600 mb-4">
                    ${product.price}
                  </p>

                  <Link
                    to={`/product/${product.id}`}
                    className="block text-center bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
                  >
                    View Product
                  </Link>

                </div>
              </div>
            ))}

          </div>
        )}

      </section>
    </div>
  );
}