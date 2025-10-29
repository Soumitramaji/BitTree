"use client";

import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useSearchParams } from "next/navigation";
import "react-toastify/dist/ReactToastify.css";

const Generate = () => {
  const searchParams = useSearchParams();
  const prefilledHandle = searchParams.get("handle");

  const [handle, setHandle] = useState(prefilledHandle || "");
  const [links, setLinks] = useState([{ linktext: "", link: "" }]);
  const [pic, setPic] = useState("");
  const [desc, setdesc] = useState("");
  const [createdHandle, setCreatedHandle] = useState(null); 

  const handleChange = (index, key, value) => {
    setLinks((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [key]: value } : item))
    );
  };

  const addLink = () => {
    setLinks([...links, { linktext: "", link: "" }]);
  };

  const removeLink = (index) => {
    setLinks((prev) => prev.filter((_, i) => i !== index));
  };

  const submitLinks = async () => {
    if (!handle.trim()) {
      toast.error("Please choose a handle.");
      return;
    }

    if (links.some((l) => !l.link || !l.linktext)) {
      toast.error("Please fill in all link fields before submitting.");
      return;
    }

    const payload = { handle, links, pic, desc };

    try {
      const res = await fetch("/api/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success) {
        toast.success(result.message);
        setLinks([{ linktext: "", link: "" }]);
        setPic("");
        setdesc("");
        if (!prefilledHandle) setHandle("");
        setCreatedHandle(handle);
      } else {
        toast.error(result.message || "Something went wrong.");
      }
    } catch (err) {
      console.error("Error creating Bittree:", err);
      toast.error("Server error. Please try again later.");
    }
  };

  return (
    <div className="bg-[#225ac0] min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left column (form) */}
      <div className="flex flex-col justify-center items-start py-45 px-40">
        <div className="flex flex-col gap-6 w-full max-w-xl">
          <h1 className="font-bold text-4xl text-white text-center">
            Create your Bittree 🌳
          </h1>

          {/* Step 1 */}
          <div>
            <h2 className="font-semibold text-2xl text-white">
              Step 1: Claim your Handle
            </h2>
            <input
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              className="bg-white text-gray-700 w-full px-4 py-2 mt-2 rounded-xl focus:outline-blue-500"
              type="text"
              placeholder="Choose a unique handle"
            />
          </div>

          {/* Step 2 */}
          <div>
            <h2 className="font-semibold text-2xl text-white">
              Step 2: Add Links
            </h2>
            {links.map((item, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-2 mt-2">
                <input
                  value={item.linktext}
                  onChange={(e) =>
                    handleChange(index, "linktext", e.target.value)
                  }
                  className="bg-white text-gray-700 px-4 py-2 rounded-xl w-full md:w-1/2 focus:outline-blue-500"
                  type="text"
                  placeholder="Enter link text (e.g. YouTube)"
                />
                <input
                  value={item.link}
                  onChange={(e) => handleChange(index, "link", e.target.value)}
                  className="bg-white text-gray-700 px-4 py-2 rounded-xl w-full md:w-1/2 focus:outline-blue-500"
                  type="text"
                  placeholder="Enter link URL"
                />
                {links.length > 1 && (
                  <button
                    onClick={() => removeLink(index)}
                    className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addLink}
              className="mt-3 bg-black text-white font-bold px-5 py-2 rounded-3xl hover:bg-gray-900 transition"
            >
              ➕ Add Another Link
            </button>
          </div>

          {/* Step 3 */}
          <div>
            <h2 className="font-semibold text-2xl text-white">
              Step 3: Add Picture & Description 
            </h2>
            <input
              value={pic}
              onChange={(e) => setPic(e.target.value)}
              className="bg-white text-gray-700 w-full px-4 py-2 mt-2 rounded-xl focus:outline-blue-500"
              type="text"
              placeholder="Enter link to your picture"
            />
            <input
              value={desc}
              onChange={(e) => setdesc(e.target.value)}
              className="bg-white text-gray-700 w-full px-4 py-2 mt-2 rounded-xl focus:outline-blue-500"
              type="text"
              placeholder="Enter Description"
            />

            {/* Submit button */}
            <button
              onClick={submitLinks}
              disabled={!handle || links.some((l) => !l.link || !l.linktext)}
              className="disabled:bg-gray-400 mt-4 bg-black text-white font-bold px-6 py-2 rounded-full hover:bg-gray-900 transition"
            >
              Create your Bittree
            </button>

            {/* View Profile button */}
            {createdHandle && (
              <button
                onClick={() => window.location.href = `/${createdHandle}`}
                className="mt-4 bg-green-500 text-white font-bold px-6 py-2 rounded-full hover:bg-green-600 transition"
              >
                👀 View your profile
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right column (image) */}
      <div className="hidden md:flex justify-center items-center">
        <img
          className="object-contain max-h-[80vh]"
          src="/login-image.webp"
          alt="Generate your Bittree illustration"
        />
      </div>

      {/* Toasts */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Generate;
