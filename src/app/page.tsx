import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/90" />
        <div className="relative max-w-7xl mx-auto px-6 py-20 sm:py-28 lg:py-36 text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight mb-6">
            Shop premium products
          </h1>
          <p className="text-lg sm:text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Discover handpicked electronics, fashion, and home essentials delivered to your door.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center px-6 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-indigo-600 transition-colors"
          >
            Browse Store
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { name: "Electronics", icon: "📱" },
            { name: "Fashion", icon: "👕" },
            { name: "Home", icon: "🏠" },
          ].map((cat) => (
            <div
              key={cat.name}
              className="bg-white rounded-xl border border-gray-200 p-6 text-center hover:border-indigo-500 transition-colors cursor-pointer"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <p className="font-semibold text-gray-900">{cat.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
