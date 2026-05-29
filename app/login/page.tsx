"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const login = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);

      router.push("/admin");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center text-white">

      <div className="w-full max-w-md border border-[#1f1f1f] p-8">

        <h1 className="text-3xl font-bold text-[#C9A24E] mb-8 text-center">
          Admin Login
        </h1>

        <div className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 bg-black border border-[#1f1f1f]"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-black border border-[#1f1f1f]"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button
            onClick={login}
            className="w-full border border-[#C9A24E] py-3 text-[#C9A24E] hover:bg-[#C9A24E] hover:text-black transition"
          >
            Login
          </button>

        </div>

      </div>

    </main>
  );
}