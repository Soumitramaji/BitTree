"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Home() {
  const [text, setText] = useState("");
  const router = useRouter();

  const createTree = async () => {
    const handle = text.trim();
    if (!handle) return;

    try {
      // Check if handle exists
      const res = await fetch("/api/checkHandle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle }),
      });
      const data = await res.json();

      if (data.exists) {
        toast.error("This handle already exists!");
        return;
      }

      // Navigate to generate page if handle is available
      router.push(`/generate?handle=${encodeURIComponent(handle)}`);
    } catch (err) {
      console.error(err);
      toast.error("Server error. Please try again.");
    }
  };

  return (
    <section className="bg-[#254f1a] min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="flex justify-center flex-col ml-[10vw] gap-4 p-6">
        <h1 className="text-[#d2e823] font-bold text-6xl">A link in bio built for you.</h1>
        <p className="text-[#d2e823] text-xl my-4">
          Join 70M+ people using Bittree for their link in bio.
        </p>
        <div className="input flex flex-col sm:flex-row gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="px-4 py-2 font-bold bg-white text-gray-600 w-72 rounded-md focus:outline-green-800"
            type="text"
            placeholder="Enter your handle"
          />
          <button
            onClick={createTree}
            disabled={!text.trim()}
            className="bg-[#d2e823] hover:bg-[#bada20] disabled:bg-gray-400 text-white rounded-full px-6 py-3 w-72 font-bold transition"
          >
            Get started for free
          </button>
        </div>
      </div>
      <div className="flex justify-center items-center">
        <img src="/home.png" alt="Home Illustration" className="object-contain h-96" />
      </div>

      {/* Toast notifications */}
      <ToastContainer position="top-right" autoClose={3000} />
    </section>
  );
}
