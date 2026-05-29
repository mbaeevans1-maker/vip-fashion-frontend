"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function CategoryPage() {
  const params = useParams();

  const slug =
    typeof params.slug === "string"
      ? params.slug
      : Array.isArray(params.slug)
      ? params.slug[0]
      : "";

  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    loadProducts();
  }, [slug]);

  const loadProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/products");
      const data = await res.json();

      const filtered = data.filter(
        (item: any) =>
          item.category?.toLowerCase() === slug.toLowerCase()
      );

      setProducts(filtered);
    } catch (error) {
      console.log("Error loading products:", error);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">

      {/* HERO SECTION */}
      <section className="text-center mb-14">

        <p className="text-[#C9A24E] tracking-[0.3em] uppercase text-sm">
          Muringi Style Luxury Collection
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mt-4 capitalize">
          {slug}
        </h1>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Exclusive handcrafted {slug} pieces designed for elegance,
          confidence, and premium fashion lifestyle.
        </p>

      </section>

      {/* PRODUCTS */}
      {products.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          No products found in this category.
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">

          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#0a0a0a] border border-[#1f1f1f] hover:border-[#C9A24E] transition duration-300"
            >

              {/* IMAGE */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[420px] object-cover"
              />

              {/* CONTENT */}
              <div className="p-5">

                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">
                    {product.name}
                  </h2>

                  <span className="text-[#C9A24E] text-xs uppercase">
                    VIP
                  </span>
                </div>

                <p className="text-gray-400 text-sm mt-3">
                  {product.description}
                </p>

                {/* ORDER BUTTON (DATABASE) */}
                <button
                  onClick={async () => {
                    const customer_name = prompt("Your Name");
                    const phone = prompt("Phone Number");

                    if (!customer_name || !phone) return;

                    await fetch("http://localhost:5000/orders", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        customer_name,
                        phone,
                        product_name: product.name,
                        product_image: product.image,
                      }),
                    });

                    alert("Order placed successfully!");
                  }}
                  className="mt-4 w-full border border-[#C9A24E] py-3 text-[#C9A24E] hover:bg-[#C9A24E] hover:text-black transition"
                >
                  Order Now
                </button>

                {/* M-PESA PAYMENT */}
                <button
                  onClick={async () => {
                    const phone = prompt(
                      "Enter M-Pesa Number (2547XXXXXXXX)"
                    );

                    if (!phone) return;

                    await fetch("http://localhost:5000/stkpush", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        phone,
                        amount: 1,
                      }),
                    });

                    alert(
                      "STK Push sent. Check your phone to complete payment."
                    );
                  }}
                  className="mt-3 w-full bg-[#C9A24E] text-black py-3 hover:opacity-90 transition"
                >
                  Pay with M-Pesa
                </button>

                {/* WHATSAPP */}
                <a
                  href={`https://wa.me/254791035266?text=Hello%20I%20am%20interested%20in%20${product.name}`}
                  target="_blank"
                  className="block mt-3 w-full text-center bg-green-600 py-3 hover:bg-green-700 transition"
                >
                  WhatsApp Inquiry
                </a>

              </div>

            </div>
          ))}

        </div>
      )}

    </main>
  );
}