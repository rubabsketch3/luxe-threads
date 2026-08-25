import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNewArrivals();
  }, []);

  async function fetchNewArrivals() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("category", "New Arrivals")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error fetching New Arrivals:", error);
    } else {
      setProducts(data);
    }

    setLoading(false);
  }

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
          Explore the latest additions to Luxe Threads.
        </p>
      </div>

      <section className="px-8 py-16">
        <h2 className="text-3xl font-bold mb-10">
          Latest Collection
        </h2>

        {products.length === 0 ? (
          <p className="text-center text-gray-500">
            No new arrivals found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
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