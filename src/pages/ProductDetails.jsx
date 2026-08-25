import { useParams, Link } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: "Classic Black Shirt",
      price: 120,
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
      description:
        "A timeless black shirt crafted for a clean and sophisticated look.",
    },
    {
      id: 2,
      name: "Luxury Beige Suit",
      price: 350,
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1000&q=80",
      description:
        "A refined beige suit designed for elegant occasions.",
    },
    {
      id: 3,
      name: "Premium Casual Jacket",
      price: 220,
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
      description:
        "A premium jacket combining comfort and modern fashion.",
    },
    {
      id: 4,
      name: "Elegant White Shirt",
      price: 140,
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80",
      description:
        "A classic white shirt perfect for both formal and casual styling.",
    },
    {
      id: 5,
      name: "Elegant Black Dress",
      price: 180,
      category: "Women",
      image:
        "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80",
      description:
        "An elegant black dress designed for a sophisticated evening look.",
    },
    {
      id: 6,
      name: "Luxury Beige Dress",
      price: 220,
      category: "Women",
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80",
      description:
        "A beautifully designed beige dress with a timeless silhouette.",
    },
    {
      id: 7,
      name: "Classic White Outfit",
      price: 160,
      category: "Women",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80",
      description:
        "A clean and elegant white outfit for a modern wardrobe.",
    },
    {
      id: 8,
      name: "Premium Evening Dress",
      price: 280,
      category: "Women",
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1000&q=80",
      description:
        "A premium evening dress created for special occasions.",
    },
    {
      id: 9,
      name: "Premium Black Blazer",
      price: 250,
      category: "New Arrival",
      image:
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80",
      description:
        "A sophisticated black blazer from our latest collection.",
    },
    {
      id: 10,
      name: "Luxury Silk Dress",
      price: 290,
      category: "New Arrival",
      image:
        "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80",
      description:
        "A luxurious silk-inspired dress with an elegant finish.",
    },
    {
      id: 11,
      name: "Classic Men's Coat",
      price: 320,
      category: "New Arrival",
      image:
        "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=1000&q=80",
      description:
        "A classic coat designed for a polished and confident appearance.",
    },
    {
      id: 12,
      name: "Elegant Evening Outfit",
      price: 260,
      category: "New Arrival",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80",
      description:
        "An elegant new arrival designed for unforgettable occasions.",
    },
  ];

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold mb-4">
          Product Not Found
        </h1>

        <Link
          to="/"
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert("Product added to cart!");
  };

  return (
    <div className="min-h-screen bg-white px-8 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[600px] object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Product Information */}
        <div>
          <p className="text-gray-500 uppercase tracking-widest mb-3">
            {product.category}
          </p>

          <h1 className="text-5xl font-bold mb-6">
            {product.name}
          </h1>

          <p className="text-3xl font-semibold mb-6">
            ${product.price}
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Add To Cart */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>

          {/* Go To Cart */}
          <Link
            to="/cart"
            className="block text-center mt-4 border border-black py-4 rounded-lg hover:bg-gray-100 transition"
          >
            Go to Cart
          </Link>

        </div>
      </div>
    </div>
  );
}