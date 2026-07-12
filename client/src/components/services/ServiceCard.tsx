import Link from "next/link";

interface ServiceProps {
  _id: string;
  title: string;
  category: string;
  price: number;
  description?: string;
  vendorId: string;
}

export default function ServiceCard({ service }: { service: ServiceProps }) {
  return (
    <div
      className="flex flex-col"
      style={{ background: "var(--cl-surface)", border: "1px solid var(--cl-border)" }}
    >
      {/* Image placeholder */}
      <div
        className="h-36 flex items-center justify-center text-3xl"
        style={{ background: "var(--cl-accent-light)", borderBottom: "1px solid var(--cl-accent-border)" }}
      >
        🛠️
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <span className="cl-badge cl-badge-accent mb-3">{service.category}</span>
        <h3
          className="font-semibold text-base mb-2 leading-snug line-clamp-2"
          style={{ color: "var(--cl-text)" }}
        >
          {service.title}
        </h3>
        <p
          className="text-xs leading-relaxed line-clamp-2 mb-4"
          style={{ color: "var(--cl-text-muted)" }}
        >
          {service.description || "No description provided."}
        </p>

        <div
          className="flex justify-between items-center pt-4 mt-auto"
          style={{ borderTop: "1px solid var(--cl-border)" }}
        >
          <span className="text-lg font-bold" style={{ color: "var(--cl-accent)" }}>
            ${service.price}
          </span>
        </div>

        <Link
          href={`/services/${service._id}`}
          className="cl-btn-primary text-center mt-4"
          style={{ display: "block" }}
        >
          Book Appointment
        </Link>
      </div>
    </div>
  );
}
