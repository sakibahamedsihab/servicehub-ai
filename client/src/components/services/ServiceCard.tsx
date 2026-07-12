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
    <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden hover:shadow-md transition flex flex-col h-full">
      <div className="h-44 bg-red-50/40 flex items-center justify-center text-4xl relative border-b border-zinc-100">
        <span>🛠️</span>
        <span className="absolute top-4 left-4 bg-red-650 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wider">
          {service.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-grow justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="font-bold text-base text-zinc-900 line-clamp-1 hover:text-red-650 transition">
            {service.title}
          </h3>
          <p className="text-zinc-500 text-xs line-clamp-2 leading-relaxed">
            {service.description || "No description provided."}
          </p>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center pt-3 border-t border-zinc-100">
            <div>
              <span className="text-xs text-zinc-400 block uppercase font-semibold text-[10px]">Price</span>
              <span className="text-lg font-black text-red-650">${service.price}</span>
            </div>
          </div>
          <Link href={`/services/${service._id}`} className="block text-center w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-2.5 rounded-lg transition text-xs uppercase tracking-wider">
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
