"use client";
import { useState } from "react";
import { http } from "@/lib/http";
import { useRouter } from "next/navigation";

interface Service {
  _id: string;
  title: string;
  category: string;
  price: number;
  description?: string;
  vendorId: string;
}

export default function ServiceList({ initialServices }: { initialServices: Service[] }) {
  const router = useRouter();
  const [services, setServices] = useState(initialServices);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;

    try {
      await http.delete(`/api/services/${id}`);
      setServices(services.filter((s) => s._id !== id));
      router.refresh();
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete service.");
    }
  };

  if (services.length === 0) {
    return (
      <div className="bg-white border border-zinc-200 p-8 rounded-2xl text-center text-zinc-500 text-sm">
        No services listed yet. Add one using the form above!
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((s) => (
        <div key={s._id} className="bg-white border border-zinc-200 p-5 rounded-2xl flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block bg-red-50 text-red-650 text-[10px] font-bold uppercase px-2 py-0.5 rounded tracking-wider">
              {s.category}
            </span>
            <h4 className="font-bold text-zinc-900 line-clamp-1">{s.title}</h4>
            <p className="text-zinc-500 text-xs line-clamp-2 leading-relaxed">{s.description || "No description."}</p>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-zinc-100">
            <span className="font-black text-red-650">${s.price}</span>
            <button
              onClick={() => handleDelete(s._id)}
              className="text-red-655 hover:text-red-700 text-xs font-bold uppercase tracking-wider hover:underline cursor-pointer"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
