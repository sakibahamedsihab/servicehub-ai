"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

export default function ServiceFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "");

  const categories = [
    "Home Cleaning",
    "Appliance Repair",
    "Personal Grooming",
    "IT & Tech Support",
    "Moving & Packing",
    "Event Management",
  ];

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (category) params.set("category", category);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (sort) params.set("sort", sort);

    startTransition(() => {
      router.push(`/services?${params.toString()}`);
    });
  };

  const handleClear = () => {
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("");
    router.push("/services");
  };

  return (
    <form onSubmit={handleApplyFilters} className="bg-white border border-zinc-200 p-6 rounded-2xl space-y-4">
      <h3 className="font-bold text-lg text-zinc-900 mb-2">Filter Services</h3>
      
      <div className="space-y-4">
        {/* Category */}
        <div>
          <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
          >
            <option value="">All Categories</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Price Range ($)</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
            />
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
            />
          </div>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Sort By</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full text-sm rounded-lg border border-zinc-350 bg-zinc-50 px-3 py-2 text-zinc-950 focus:outline-none focus:border-zinc-900 focus:bg-white transition"
          >
            <option value="">Default</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="pt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleClear}
          className="w-full border border-zinc-300 hover:bg-zinc-50 text-zinc-700 font-bold py-2 rounded-lg text-sm transition uppercase tracking-wider cursor-pointer"
        >
          Clear
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-2 rounded-lg text-sm transition uppercase tracking-wider cursor-pointer"
        >
          {isPending ? "..." : "Apply"}
        </button>
      </div>
    </form>
  );
}
