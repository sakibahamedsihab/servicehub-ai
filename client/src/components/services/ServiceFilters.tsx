"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

const CATEGORIES = [
  "Home Cleaning",
  "Appliance Repair",
  "Personal Grooming",
  "IT & Tech Support",
  "Moving & Packing",
  "Event Management",
];

export default function ServiceFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "");

  const applyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (sort) params.set("sort", sort);
    startTransition(() => router.push(`/services?${params.toString()}`));
  };

  const clearFilters = () => {
    setCategory(""); setMinPrice(""); setMaxPrice(""); setSort("");
    router.push("/services");
  };

  return (
    <form
      onSubmit={applyFilters}
      className="p-5 space-y-5"
      style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}
    >
      <p className="font-semibold text-sm" style={{ color: "var(--cl-text)" }}>Filters</p>

      <div>
        <label className="cl-label">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="cl-input"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c, i) => <option key={i} value={c}>{c}</option>)}
        </select>
      </div>

      <div>
        <label className="cl-label">Price range ($)</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="cl-input"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="cl-input"
          />
        </div>
      </div>

      <div>
        <label className="cl-label">Sort by</label>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="cl-input">
          <option value="">Default</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2">
        <button
          type="button"
          onClick={clearFilters}
          className="cl-btn-outline text-center"
          style={{ display: "block" }}
        >
          Clear
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="cl-btn-primary text-center"
          style={{ display: "block", opacity: isPending ? 0.7 : 1 }}
        >
          {isPending ? "…" : "Apply"}
        </button>
      </div>
    </form>
  );
}
