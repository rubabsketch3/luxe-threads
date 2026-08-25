import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Men",
    collection: "",
    description: "",
    stock: "",
  });

  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error fetching products:", error);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function addProduct(e) {
    e.preventDefault();

    if (!imageFile) {
      alert("Please select a product image.");
      return;
    }

    setAdding(true);

    try {
      const fileName = `${Date.now()}-${imageFile.name}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(fileName, imageFile);

      if (uploadError) {
        throw uploadError;
      }

      const { data: publicUrlData } = supabase.storage
        .from("product-images")
        .getPublicUrl(fileName);

      const imageUrl = publicUrlData.publicUrl;

      const { error: insertError } = await supabase
        .from("products")
        .insert([
          {
            name: formData.name,
            price: Number(formData.price),
            category: formData.category,
            collection: formData.collection,
            description: formData.description,
            image_url: imageUrl,
            stock: Number(formData.stock),
          },
        ]);

      if (insertError) {
        throw insertError;
      }

      alert("Product added successfully!");

      setFormData({
        name: "",
        price: "",
        category: "Men",
        collection: "",
        description: "",
        stock: "",
      });

      setImageFile(null);

      const fileInput = document.getElementById("productImage");
      if (fileInput) {
        fileInput.value = "";
      }

      setShowAddProduct(false);

      fetchProducts();
    } catch (error) {
      console.error("Add product error:", error);
      alert("Product could not be added.");
    }

    setAdding(false);
  }

  async function deleteProduct(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete error:", error);
      alert("Product could not be deleted.");
    } else {
      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== id)
      );
    }
  }

  const menCount = products.filter(
    (product) => product.category === "Men"
  ).length;

  const womenCount = products.filter(
    (product) => product.category === "Women"
  ).length;

  const newArrivalsCount = products.filter(
    (product) =>
      product.category === "New Arrivals" ||
      product.collection === "New Arrivals"
  ).length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  return (
    <div
  className="min-h-screen bg-cover bg-center bg-fixed text-gray-900"
  style={{
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.88)), url('https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=2000&q=85')",
  }}
>

    {/* TOP NAVBAR */}
<header className="bg-white/95 backdrop-blur-md border-b border-stone-200 sticky top-0 z-40 shadow-sm">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

    <div>
      <h1 className="text-2xl font-serif tracking-[0.15em] text-stone-800">
        LUXE THREADS
      </h1>

      <p className="text-xs tracking-[0.25em] text-stone-500 mt-1">
        ADMIN PANEL
      </p>
    </div>

    <nav className="flex items-center gap-3">

      <a
        href="#dashboard"
        className="px-4 py-2 rounded-lg bg-stone-800 text-white text-sm"
      >
        Dashboard
      </a>

      <a
        href="#products"
        className="px-4 py-2 rounded-lg text-stone-600 hover:bg-stone-100 text-sm transition"
      >
        Products
      </a>

      <button
        onClick={() => setShowAddProduct(true)}
        className="px-5 py-2 rounded-lg bg-amber-700 text-white text-sm hover:bg-amber-800 transition shadow-sm"
      >
        + Add Product
      </button>

    </nav>

  </div>
</header>
      

        <div className="px-6 py-7 border-b border-gray-800">
          <h1 className="text-2xl font-serif tracking-widest">
            LUXE THREADS
          </h1>

          <p className="text-xs text-gray-400 tracking-[0.25em] mt-2">
            ADMIN PANEL
          </p>
        </div>

        <nav className="p-4 space-y-2">

          <a
            href="#dashboard"
            className="block rounded-lg bg-white text-black px-4 py-3 font-medium"
          >
            Dashboard
          </a>

          <a
            href="#products"
            className="block rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            Products
          </a>

          <button
            onClick={() => setShowAddProduct(true)}
            className="w-full text-left rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            Add Product
          </button>

        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-gray-800 p-5">
          <p className="text-xs text-gray-500">
            LUXE THREADS
          </p>

          <p className="text-sm text-gray-300 mt-1">
            Store Management
          </p>
        </div>

      {/* MAIN CONTENT */}
      <main className="md:ml-64 min-w-0 p-5 sm:p-8">

        {/* HEADER */}
        <div
          id="dashboard"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-gray-500">
              Welcome back
            </p>

            <h2 className="text-4xl font-serif font-bold mt-2">
              Admin Dashboard
            </h2>

            <p className="text-gray-500 mt-2">
              Manage your Luxe Threads store from one place.
            </p>
          </div>

          <button
            onClick={() => setShowAddProduct(true)}
            className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition shadow-lg"
          >
            + Add Product
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <p className="text-sm text-gray-500">
              Total Products
            </p>

            <h3 className="text-4xl font-bold mt-2">
              {products.length}
            </h3>

            <p className="text-xs text-gray-400 mt-2">
              Products in store
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <p className="text-sm text-gray-500">
              Men Collection
            </p>

            <h3 className="text-4xl font-bold mt-2">
              {menCount}
            </h3>

            <p className="text-xs text-gray-400 mt-2">
              Men's products
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <p className="text-sm text-gray-500">
              Women Collection
            </p>

            <h3 className="text-4xl font-bold mt-2">
              {womenCount}
            </h3>

            <p className="text-xs text-gray-400 mt-2">
              Women's products
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <p className="text-sm text-gray-500">
              New Arrivals
            </p>

            <h3 className="text-4xl font-bold mt-2">
              {newArrivalsCount}
            </h3>

            <p className="text-xs text-gray-400 mt-2">
              Latest products
            </p>
          </div>

        </div>

        {/* STOCK SUMMARY */}
        <div className="bg-black text-white rounded-2xl p-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>
            <p className="text-gray-400 text-sm">
              Inventory Overview
            </p>

            <h3 className="text-2xl font-semibold mt-1">
              {totalStock} items currently in stock
            </h3>
          </div>

          <button
            onClick={fetchProducts}
            className="border border-gray-600 px-5 py-2.5 rounded-lg hover:bg-white hover:text-black transition"
          >
            Refresh Products
          </button>

        </div>

        {/* ADD PRODUCT */}
        {showAddProduct && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8 mb-8">

            <div className="flex items-center justify-between mb-6">

              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Store Management
                </p>

                <h2 className="text-2xl font-bold mt-1">
                  Add New Product
                </h2>
              </div>

              <button
                onClick={() => setShowAddProduct(false)}
                className="text-gray-400 hover:text-black text-2xl"
              >
                ×
              </button>

            </div>

            <form
              onSubmit={addProduct}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >

              <div>
                <label className="block text-sm font-medium mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Premium Black Blazer"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  placeholder="250"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="New Arrivals">New Arrivals</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Collection
                </label>

                <input
                  type="text"
                  name="collection"
                  placeholder="e.g. Winter Collection"
                  value={formData.collection}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Stock
                </label>

                <input
                  type="number"
                  name="stock"
                  placeholder="10"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Product Image
                </label>

                <input
                  id="productImage"
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setImageFile(e.target.files[0])
                  }
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  placeholder="Describe the product..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div className="md:col-span-2 flex gap-3">

                <button
                  type="submit"
                  disabled={adding}
                  className="bg-black text-white px-7 py-3 rounded-xl hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {adding
                    ? "Adding Product..."
                    : "Add Product"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowAddProduct(false)}
                  className="border border-gray-300 px-7 py-3 rounded-xl hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

              </div>

            </form>
          </div>
        )}

        {/* PRODUCTS */}
        <div
          id="products"
          className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
        >

          <div className="p-6 border-b border-gray-200">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Inventory
                </p>

                <h2 className="text-2xl font-bold mt-1">
                  Products
                </h2>
              </div>

              <span className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium">
                {products.length} Products
              </span>

            </div>

          </div>

          {loading ? (
            <div className="p-16 text-center text-gray-500">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="p-16 text-center text-gray-500">
              No products found.
            </div>
          ) : (

            <div className="overflow-x-auto w-full">

              <table className="w-full min-w-[950px]">

                <thead className="bg-gray-50 border-b border-gray-200">

                  <tr>

                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-500">
                      Product
                    </th>

                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-500">
                      Price
                    </th>

                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-500">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-500">
                      Stock
                    </th>

                    <th className="px-6 py-4 text-left text-xs uppercase tracking-wider text-gray-500">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {products.map((product) => (

                    <tr
                      key={product.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >

                      {/* IMAGE + NAME */}
                      <td className="px-6 py-5 min-w-[320px]">

                        <div className="flex items-center gap-4">

                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-20 h-20 min-w-[80px] object-cover rounded-xl border border-gray-200 shadow-sm"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />

                          <div>

                            <p className="font-semibold text-gray-900">
                              {product.name}
                            </p>

                            <p className="text-sm text-gray-400 mt-1">
                              {product.collection ||
                                "Luxe Threads"}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* PRICE */}
                      <td className="px-6 py-5 font-semibold">
                        ${product.price}
                      </td>

                      {/* CATEGORY */}
                      <td className="px-6 py-5">

                        <span className="inline-flex px-3 py-1 rounded-full bg-gray-100 text-sm">
                          {product.category}
                        </span>

                      </td>

                      {/* STOCK */}
                      <td className="px-6 py-5">

                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-sm ${
                            Number(product.stock) > 0
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {product.stock > 0
                            ? `${product.stock} in stock`
                            : "Out of stock"}
                        </span>

                      </td>

                      {/* DELETE */}
                      <td className="px-6 py-5">

                        <button
                          onClick={() =>
                            deleteProduct(product.id)
                          }
                          className="text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </main>
    </div>
  );
}