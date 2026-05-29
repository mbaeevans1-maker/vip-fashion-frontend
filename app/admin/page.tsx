"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    image: "",
    description: "",
  });

  // LOAD PRODUCTS
  const loadProducts = async () => {
    const res = await fetch("http://localhost:5000/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    router.push("/login");
    return;
  }

  loadProducts();
}, []);

  // SAVE (ADD or UPDATE)
  const saveProduct = async () => {
    if (editing) {
      await fetch(`http://localhost:5000/products/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setEditing(null);
    } else {
      await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setForm({
      name: "",
      category: "",
      image: "",
      description: "",
    });

    loadProducts();
  };

  // DELETE PRODUCT
  const deleteProduct = async (id: number) => {
    await fetch(`http://localhost:5000/products/${id}`, {
      method: "DELETE",
    });

    loadProducts();
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-[#C9A24E] text-center">
        VIP Fashion Admin Dashboard
      </h1>

      {/* FORM */}
      <div className="max-w-xl mx-auto mt-10 space-y-3">

        {/* NAME */}
        <input
          className="w-full p-3 bg-black border border-[#1f1f1f]"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        {/* CATEGORY */}
        <input
          className="w-full p-3 bg-black border border-[#1f1f1f]"
          placeholder="Category (shoes, suits, wedding)"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        {/* IMAGE UPLOAD */}
        <input
          type="file"
          className="w-full p-3 bg-black border border-[#1f1f1f]"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            const formData = new FormData();
            formData.append("image", file);

            const res = await fetch("http://localhost:5000/upload", {
              method: "POST",
              body: formData,
            });

            const data = await res.json();

            setForm((prev) => ({
              ...prev,
              image: data.url,
            }));
          }}
        />

        {/* DESCRIPTION */}
        <textarea
          className="w-full p-3 bg-black border border-[#1f1f1f]"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        {/* SAVE BUTTON */}
        <button
          onClick={saveProduct}
          className="w-full border border-[#C9A24E] py-3 text-[#C9A24E] hover:bg-[#C9A24E] hover:text-black transition"
        >
          {editing ? "Update Product" : "Add Product"}
        </button>

      </div>

      {/* PRODUCT LIST */}
      <div className="max-w-4xl mx-auto mt-16">

        <h2 className="text-xl font-semibold mb-4 text-gray-300">
          Current Products
        </h2>

        <div className="space-y-3">

          {products.length === 0 ? (
            <p className="text-gray-500 text-center">
              No products yet
            </p>
          ) : (
            products.map((p) => (
              <div
                key={p.id}
                className="border border-[#1f1f1f] p-4 flex justify-between items-center"
              >

                {/* INFO */}
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-gray-500 text-sm">{p.category}</p>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-2">

                  {/* EDIT */}
                  <button
                    onClick={() => {
                      setEditing(p);
                      setForm(p);
                    }}
                    className="text-yellow-400 border border-yellow-400 px-3 py-1 hover:bg-yellow-400 hover:text-black transition"
                  >
                    Edit
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="text-red-500 border border-red-500 px-3 py-1 hover:bg-red-500 hover:text-black transition"
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

      </div>

    </main>
  );
}