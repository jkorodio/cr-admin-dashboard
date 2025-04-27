import { Car } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-[#bfd730] border-2 border-[#8eb50b]">
        <Car className="h-4 w-4 text-[#2d3a0f]" />
      </div>
      <span className="font-bold text-lg">
        <span className="text-[#8eb50b]">Driver</span>
        <span className="text-[#2d3a0f]">Global</span>
      </span>
    </div>
  );
}
