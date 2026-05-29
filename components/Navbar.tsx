import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-6 border-b border-[#1f1f1f] bg-black">

      {/* BRAND LOGO */}
      <Link href="/">
        <h1 className="text-xl md:text-2xl font-bold tracking-[0.4em] text-[#C9A24E]">
          MURINGI
        </h1>
      </Link>

      {/* NAV LINKS */}
      <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">

        <Link href="/" className="hover:text-[#C9A24E] transition">
          Home
        </Link>

        <Link href="/collections" className="hover:text-[#C9A24E] transition">
          Collections
        </Link>

        <Link href="/collections/wedding" className="hover:text-[#C9A24E] transition">
          Wedding
        </Link>

        <Link href="/collections/shoes" className="hover:text-[#C9A24E] transition">
          Shoes
        </Link>

        <Link href="/admin" className="hover:text-[#C9A24E] transition">
          Admin
        </Link>

      </div>

      {/* VIP CONTACT BUTTON */}
      <a
        href="https://wa.me/254791035266"
        target="_blank"
        className="border border-[#C9A24E] px-5 py-2 text-sm text-[#C9A24E] hover:bg-[#C9A24E] hover:text-black transition font-medium"
      >
        VIP Contact
      </a>

    </nav>
  );
}