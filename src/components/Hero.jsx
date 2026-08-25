export default function Hero() {
  return (
    <section
      className="relative h-[650px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1800&q=90')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-6">
        <p className="uppercase tracking-[0.5em] text-sm mb-6">
          Luxury Fashion Collection
        </p>

        <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-wide mb-6">
          LUXE THREADS
        </h1>

        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10">
          Timeless elegance. Modern luxury. Discover fashion
          designed to make every moment unforgettable.
        </p>

        <a
          href="/new-arrivals"
          className="inline-block bg-white text-black px-10 py-4 uppercase tracking-widest font-semibold hover:bg-gray-200 transition duration-300"
        >
          Shop Now
        </a>
      </div>
    </section>
  );
}