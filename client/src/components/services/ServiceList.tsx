"use client";
import { http } from "@/lib/http";

interface Service {
  _id: string;
  title: string;
  category: string;
  price: number;
  description?: string;
}

export default function ServiceList({ 
  services, 
  setServices,
  onEdit
}: { 
  services: Service[], 
  setServices: (s: Service[]) => void,
  onEdit: (s: Service) => void
}) {

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    try {
      await http.delete(`/api/services/${id}`);
      setServices(services.filter((s) => s._id !== id));
    } catch {
      alert("Failed to delete service.");
    }
  };

  if (services.length === 0) {
    return (
      <div
        className="py-16 text-center mt-6"
        style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}
      >
        <p className="text-sm" style={{ color: "var(--cl-text-muted)" }}>
          You haven't listed any services yet.
        </p>
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid var(--cl-border)", marginTop: "24px" }}>
      {/* Table header */}
      <div
        className="grid grid-cols-12 gap-4 px-5 py-3 text-xs font-semibold uppercase tracking-wider"
        style={{ background: "var(--cl-warm-gray)", borderBottom: "1px solid var(--cl-border)", color: "var(--cl-text-muted)" }}
      >
        <span className="col-span-5">Service</span>
        <span className="col-span-3">Category</span>
        <span className="col-span-2">Price</span>
        <span className="col-span-2 text-right">Action</span>
      </div>

      {services.map((s, i) => (
        <div
          key={s._id}
          className="grid grid-cols-12 gap-4 px-5 py-4 items-center"
          style={{
            borderBottom: i < services.length - 1 ? "1px solid var(--cl-border)" : "none",
            background: "var(--cl-surface)",
          }}
        >
          <div className="col-span-5">
            <p className="font-semibold text-sm line-clamp-1" style={{ color: "var(--cl-text)" }}>{s.title}</p>
            {s.description && (
              <p className="text-xs line-clamp-1 mt-0.5" style={{ color: "var(--cl-text-subtle)" }}>{s.description}</p>
            )}
          </div>
          <div className="col-span-3">
            <span className="cl-badge cl-badge-accent">{s.category}</span>
          </div>
          <div className="col-span-2">
            <span className="font-bold text-sm" style={{ color: "var(--cl-accent)" }}>${s.price}</span>
          </div>
          <div className="col-span-2 flex justify-end gap-3">
            <button
              onClick={() => onEdit(s)}
              className="text-xs font-semibold uppercase tracking-wider transition-colors hover:underline"
              style={{ color: "var(--cl-text)", background: "none", border: "none" }}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(s._id)}
              className="text-xs font-semibold uppercase tracking-wider transition-colors hover:underline"
              style={{ color: "#C0392B", background: "none", border: "none" }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
