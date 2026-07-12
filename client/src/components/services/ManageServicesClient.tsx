"use client";
import { useState } from "react";
import ServiceForm from "./ServiceForm";
import ServiceList from "./ServiceList";

interface Service {
  _id: string;
  title: string;
  category: string;
  price: number;
  description?: string;
  imageUrl?: string;
}

export default function ManageServicesClient({ initialServices }: { initialServices: Service[] }) {
  const [services, setServices] = useState(initialServices);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const handleSuccess = () => {
    // Force a reload to fetch new data or we could just trigger router.refresh()
    window.location.reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: "var(--cl-text)" }}>
            My Services
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--cl-text-muted)" }}>
            You have added {services.length} service{services.length === 1 ? "" : "s"}.
          </p>
        </div>

        {!showAddForm && !editingService && (
          <button
            onClick={() => setShowAddForm(true)}
            className="cl-btn-primary"
          >
            + Add Service
          </button>
        )}
      </div>

      {(showAddForm || editingService) ? (
        <div style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)", padding: "24px" }}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold" style={{ color: "var(--cl-text)" }}>
              {editingService ? "Edit Service" : "Add New Service"}
            </h2>
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingService(null);
              }}
              className="text-sm font-medium hover:underline"
              style={{ color: "var(--cl-text-muted)" }}
            >
              Cancel
            </button>
          </div>
          <ServiceForm
            initialData={editingService || undefined}
            onSuccess={handleSuccess}
          />
        </div>
      ) : (
        <ServiceList 
          services={services} 
          setServices={setServices}
          onEdit={(service) => setEditingService(service)}
        />
      )}
    </div>
  );
}
