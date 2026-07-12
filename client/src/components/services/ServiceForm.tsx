"use client";
import { useState } from "react";
import { http } from "@/lib/http.js";
import { useRouter } from "next/navigation";

export default function ServiceForm({ onServiceCreated }: { onServiceCreated?: () => void }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const categories = [
    "Home Cleaning",
    "Appliance Repair",
    "Personal Grooming",
    "IT & Tech Support",
    "Moving & Packing",
    "Event Management",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!title || !price || !category) {
      setError("Please fill in all required fields (Title, Price, Category).");
      setLoading(false);
      return;
    }

    try {
      await http.post("/api/services", {
        title,
        price: Number(price),
        category,
        description,
        imageUrl: imageUrl || undefined,
      });

      setSuccess("Service created successfully!");
      setTitle("");
      setPrice("");
      setCategory("");
      setDescription("");
      setImageUrl("");
      
      if (onServiceCreated) {
        onServiceCreated();
      } else {
        router.refresh();
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to create service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl space-y-4 shadow-sm">
      <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">Add New Service</h3>
      
      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-650 dark:text-red-400 text-xs rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-650 dark:text-emerald-400 text-xs rounded-lg">
          {success}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Service Title *</label>
          <input
            type="text"
            placeholder="e.g. Sofa Deep Cleaning"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 px-3 py-2 text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Price ($) *</label>
          <input
            type="number"
            placeholder="45"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 px-3 py-2 text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Category *</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 px-3 py-2 text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Select Category</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Image URL (Optional)</label>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 px-3 py-2 text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Description</label>
        <textarea
          rows={3}
          placeholder="Describe your service offerings..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-850 px-3 py-2 text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg text-sm transition"
      >
        {loading ? "Adding Service..." : "Add Service"}
      </button>
    </form>
  );
}
