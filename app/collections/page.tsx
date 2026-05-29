import Link from "next/link";

const categories = [
  {
    name: "Wedding",
    slug: "wedding",
    description: "Luxury bridal and wedding fashion",
  },
  {
    name: "Shoes",
    slug: "shoes",
    description: "Premium designer footwear collection",
  },
  {
    name: "Suits",
    slug: "suits",
    description: "Elegant men’s luxury suits",
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Luxury fashion accessories and details",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-14">

      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-[#C9A24E]">
          Exclusive Collections
        </h1>

        <p className="text-gray-400 mt-4 leading-relaxed">
          Private curated fashion categories designed for elite clients.
          Each collection represents luxury, elegance, and exclusivity.
        </p>
      </div>

      {/* CATEGORY GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14 max-w-5xl mx-auto">

        {categories.map((cat) => (
          <Link key={cat.slug} href={`/collections/${cat.slug}`}>
            <div className="border border-[#1f1f1f] p-10 text-center hover:border-[#C9A24E] hover:bg-[#0a0a0a] transition cursor-pointer group">

              <h2 className="text-2xl font-semibold group-hover:text-[#C9A24E] transition">
                {cat.name}
              </h2>

              <p className="text-gray-500 mt-3 text-sm">
                {cat.description}
              </p>

              <p className="mt-6 text-xs text-gray-600 tracking-wide">
                VIEW COLLECTION →
              </p>

            </div>
          </Link>
        ))}

      </div>

      {/* BOTTOM TRUST STRIP */}
      <div className="mt-20 text-center border-t border-[#1f1f1f] pt-10">

        <p className="text-gray-500 text-sm">
          VIP ACCESS ONLY • LIMITED COLLECTIONS • PREMIUM CLIENT EXPERIENCE
        </p>

      </div>

    </main>
  );
}