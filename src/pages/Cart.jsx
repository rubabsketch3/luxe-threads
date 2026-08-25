import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Cart() {
  const [cart, setCart] = useState([]);

  const [showCheckout, setShowCheckout] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const updateQuantity = (id, change) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: Math.max(
              1,
              item.quantity + change
            ),
          }
        : item
    );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * item.quantity,
    0
  );

  const handleCustomerChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!customer.name || !customer.email) {
      alert("Please enter your name and email.");
      return;
    }

    setLoading(true);

    try {
      const orders = cart.map((item) => ({
        customer_name: customer.name,
        customer_email: customer.email,
        product_name: item.name,
        price: Number(item.price),
        quantity: item.quantity,
        total: Number(item.price) * item.quantity,
      }));

      const { error } = await supabase
        .from("orders")
        .insert(orders);

      if (error) {
        console.error(error);
        alert("Order failed. Please try again.");
        return;
      }

      localStorage.removeItem("cart");
      setCart([]);
      setSuccess(true);
      setShowCheckout(false);
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 px-6">
        <div className="bg-white shadow-xl rounded-2xl p-12 text-center max-w-lg">
          <div className="text-6xl mb-6">✓</div>

          <h1 className="text-4xl font-bold mb-4">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-600 mb-8">
            Thank you for shopping with Luxe Threads.
            Your order has been saved successfully.
          </p>

          <button
            onClick={() => {
              setSuccess(false);
              window.location.href = "/";
            }}
            className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
        <h1 className="text-4xl font-bold mb-4">
          Your Cart is Empty
        </h1>

        <p className="text-gray-600 mb-8">
          Add some beautiful products to your cart.
        </p>

        <button
          onClick={() => {
            window.location.href = "/";
          }}
          className="bg-black text-white px-8 py-3 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-8 py-16">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-10">
          Shopping Cart
        </h1>

        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-xl shadow flex flex-col md:flex-row gap-6 items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-32 h-32 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h2 className="text-xl font-bold">
                  {item.name}
                </h2>

                <p className="text-gray-600 mt-2">
                  ${Number(item.price).toFixed(2)}
                </p>

                <div className="flex items-center gap-4 mt-4">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, -1)
                    }
                    className="border px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, 1)
                    }
                    className="border px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-xl mb-4">
                  $
                  {(
                    Number(item.price) *
                    item.quantity
                  ).toFixed(2)}
                </p>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                  className="text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* TOTAL */}
        <div className="bg-white mt-10 p-8 rounded-xl shadow">
          <div className="flex justify-between text-2xl font-bold mb-6">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {!showCheckout && (
            <button
              onClick={() => setShowCheckout(true)}
              className="w-full bg-black text-white py-4 rounded-lg text-lg font-semibold hover:bg-gray-800"
            >
              Proceed to Checkout
            </button>
          )}

          {/* CHECKOUT FORM */}
          {showCheckout && (
            <form
              onSubmit={handleCheckout}
              className="mt-8 border-t pt-8"
            >
              <h2 className="text-2xl font-bold mb-6">
                Checkout
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block font-medium mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={customer.name}
                    onChange={handleCustomerChange}
                    placeholder="Enter your name"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={handleCustomerChange}
                    placeholder="Enter your email"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-black text-white py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 disabled:opacity-50"
                >
                  {loading
                    ? "Placing Order..."
                    : "Place Order"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}