import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface VerdictProps {
  title: string;
  imageSrc: string;
  category?: string;
}

export default function VerdictCard({ title, imageSrc, category = "Supreme Court" }: VerdictProps) {
  return (
    <div className="group relative bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-yellow-600/50 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-900/10 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-80" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-yellow-600/90 text-black text-[10px] font-bold uppercase tracking-wider rounded-sm backdrop-blur-sm">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-serif text-xl text-zinc-100 font-medium leading-snug mb-4 line-clamp-3 group-hover:text-yellow-500 transition-colors duration-200">
          {title}
        </h3>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-zinc-800">
          <span className="text-xs text-zinc-500 font-medium">Coming Soon</span>
          <button className="flex items-center gap-2 text-xs font-bold text-yellow-500 group-hover:translate-x-1 transition-transform uppercase tracking-wider">
            Read Headnote <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
