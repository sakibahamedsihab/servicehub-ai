"use client";
import { useState, useEffect } from "react";
import { http } from "@/lib/http";
import { useRouter } from "next/navigation";

const CATEGORIES = [
  "Home Cleaning", "Appliance Repair", "Personal Grooming",
  "IT & Tech Support", "Moving & Packing", "Event Management",
];

interface Service {
  _id: string;
  title: string;
  category: string;
  price: number;
  description?: string;
}

export default function ServiceForm({ 
  onSuccess,
  initialData 
}: { 
  onSuccess?: () => void,
  initialData?: Service
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title || "");
  const [price, setPrice] = useState(initialData?.price?.toString() || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setPrice(initialData.price.toString());
      setCategory(initialData.category);
      setDescription(initialData.description || "");
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !category) {
      setError("Title, price, and category are required.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      if (initialData) {
        await http.patch(`/api/services/${initialData._id}`, { title, price: Number(price), category, description });
        setSuccess("Service updated successfully.");
      } else {
        await http.post("/api/services", { title, price: Number(price), category, description });
        setSuccess("Service created successfully.");
      }
      
      if (onSuccess) {
        onSuccess();
      } else {
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || "Failed to save service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 space-y-5"
    >
      <div>
        <p className="font-semibold text-sm mb-1" style={{ color: "var(--cl-text)" }}>
          {initialData ? "Edit Service details" : "Fill in the details to list a new service."}
        </p>
      </div>

      {error && (
        <div className="px-4 py-3 text-xs" style={{ background: "#FEF2F0", border: "1px solid #F5C5BC", color: "#C0392B" }}>{error}</div>
      )}
      {success && (
        <div className="px-4 py-3 text-xs" style={{ background: "#F0FAF4", border: "1px solid #B6E8C8", color: "#1A7A3C" }}>{success}</div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="cl-label">Service title *</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="e.g. Sofa Deep Cleaning" className="cl-input" />
        </div>
        <div>
          <label className="cl-label">Price ($) *</label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required placeholder="45" min="1" className="cl-input" />
        </div>
      </div>

      <div>
        <label className="cl-label">Category *</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} required className="cl-input">
          <option value="">Select a category</option>
          {CATEGORIES.map((c, i) => <option key={i} value={c}>{c}</option>)}
        </select>
      </div>

      <div>
        <label className="cl-label">Description</label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what this service includes…"
          className="cl-input"
          style={{ resize: "vertical" }}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="cl-btn-primary w-full text-center"
        style={{ display: "block", opacity: loading ? 0.7 : 1 }}
      >
        {loading ? "Saving…" : initialData ? "Save Changes" : "Add Service"}
      </button>
    </form>
  );
}
