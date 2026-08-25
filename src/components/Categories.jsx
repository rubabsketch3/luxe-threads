import { Link } from "react-router-dom";

export default function Categories() {
  const categories = [
    {
      title: "MEN",
      subtitle: "Refined Styles",
      image:
        "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1000&q=85",
      link: "/men",
    },
    {
      title: "WOMEN",
      subtitle: "Timeless Elegance",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85",
      link: "/women",
    },
    {
      title: "NEW ARRIVALS",
      subtitle: "The Latest Collection",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85",
      link: "/new-arrivals",
    },
  ];

  return (
    <section className="bg-white py-20 px-8">
      <div className="text-center mb-12">
        <p className="uppercase tracking-[0.4em] text-sm text-gray-500 mb-4">
          Explore
        </p>

        <h2 className="text-4xl md:text-5xl font-serif font-bold">
          Discover Your Style
        </h2>

        <p className="text-gray-500 mt-4">
          Explore our curated collections
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link
            to={category.link}
            key={category.title}
            className="group relative h-[500px] overflow-hidden"
          >
            <img
              src={category.image}
              alt={category.title}
              className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition duration-500"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
              <p className="uppercase tracking-[0.3em] text-sm mb-3">
                {category.subtitle}
              </p>

              <h3 className="text-4xl font-serif font-bold mb-6">
                {category.title}
              </h3>

              <span className="border border-white px-7 py-3 uppercase tracking-widest text-sm group-hover:bg-white group-hover:text-black transition duration-300">
                Explore
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}