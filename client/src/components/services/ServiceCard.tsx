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
    <div className="bg-white dark:bg-zinc-900 border border-zinc-250/50 dark:border-zinc-800/80 rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition flex flex-col h-full">
      <div className="h-44 bg-indigo-50 dark:bg-indigo-950/20 flex items-center justify-center text-4xl relative">
        <span>🛠️</span>
        <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          {service.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-grow justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-bold text-lg text-zinc-900 dark:text-white line-clamp-1">{service.title}</h3>
          <p className="text-zinc-500 text-xs line-clamp-2 leading-relaxed">{service.description || "No description provided."}</p>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center pt-3 border-t border-zinc-100 dark:border-zinc-850">
            <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">${service.price}</span>
          </div>
          <Link href={`/services/${service._id}`} className="block text-center w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition text-sm">
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
