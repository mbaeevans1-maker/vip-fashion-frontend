import Navbar from "../components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center h-[90vh] text-center px-6">

        <p className="text-[#C9A24E] tracking-[0.4em] text-xs">
          MURINGI STYLE
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mt-5 leading-tight tracking-tight">
          Luxury Fashion <br /> Concierge Experience
        </h1>

        <p className="mt-6 text-gray-400 text-lg max-w-2xl leading-relaxed">
          Exclusive wedding wear, premium suits, luxury shoes, and curated accessories
          for elite clients. Private invite-only access.
        </p>

        <p className="mt-4 text-xs text-gray-500 tracking-wide">
          PRIVATE ACCESS ONLY • LIMITED COLLECTIONS • VIP CLIENT EXPERIENCE
        </p>

        {/* CTA BUTTONS */}
        <div className="flex flex-col md:flex-row gap-4 mt-10">

          <Link href="/collections">
            <button className="border border-[#C9A24E] px-8 py-3 text-[#C9A24E] hover:bg-[#C9A24E] hover:text-black transition font-medium">
              Explore Collections
            </button>
          </Link>

          <a
            href="https://wa.me/254791035266"
            target="_blank"
            className="border border-white px-8 py-3 hover:bg-white hover:text-black transition font-medium"
          >
            Contact VIP Stylist
          </a>

        </div>

      </section>

      {/* BRAND STRIP */}
      <section className="border-t border-[#1f1f1f] py-16 text-center px-6">

        <h2 className="text-2xl md:text-3xl font-bold text-[#C9A24E]">
          Private Luxury Fashion House
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto leading-relaxed">
          We curate exclusive fashion pieces for weddings, events, and luxury lifestyle.
          Every item is selected for elegance, quality, and presence.
        </p>

      </section>

      {/* FEATURED CATEGORIES */}
      <section className="py-16 px-6">

        <h2 className="text-center text-2xl font-bold mb-12">
          Featured Collections
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">

          <Link href="/collections/wedding">
            <div className="border border-[#1f1f1f] p-10 text-center hover:border-[#C9A24E] hover:bg-[#0a0a0a] transition cursor-pointer">
              Wedding
            </div>
          </Link>

          <Link href="/collections/shoes">
            <div className="border border-[#1f1f1f] p-10 text-center hover:border-[#C9A24E] hover:bg-[#0a0a0a] transition cursor-pointer">
              Shoes
            </div>
          </Link>

          <Link href="/collections/suits">
            <div className="border border-[#1f1f1f] p-10 text-center hover:border-[#C9A24E] hover:bg-[#0a0a0a] transition cursor-pointer">
              Suits
            </div>
          </Link>

          <Link href="/collections/accessories">
            <div className="border border-[#1f1f1f] p-10 text-center hover:border-[#C9A24E] hover:bg-[#0a0a0a] transition cursor-pointer">
              Accessories
            </div>
          </Link>

        </div>

      </section>

      {/* TRUST / CONTACT SECTION */}
      <section className="border-t border-[#1f1f1f] py-16 px-6 text-center">

        <h2 className="text-2xl font-bold text-[#C9A24E]">
          VIP Concierge Access
        </h2>

        <p className="text-gray-400 mt-3">
          Direct access for orders, styling, and custom luxury sourcing
        </p>

        <div className="mt-8 space-y-2 text-gray-500 text-sm">

          <p>📞 0791035266</p>
          <p>💼 M-Pesa Till: 6690913</p>
          <p>📧 jjoan19muringi@gmail.com</p>
          <p>🎵 TikTok: @joan 5.6</p>

        </div>

      </section>

    </main>
  );
}