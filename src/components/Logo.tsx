import Image from "next/image";

export function Logo({ className = "w-40 h-20" }: { className?: string }) {
  return (
    <div className={className + " relative flex items-center justify-center overflow-visible"}>
      <Image 
        src="/logo.png" 
        alt="BidPilot AI Logo" 
        fill
        className="object-contain object-left scale-150"
        priority
      />
    </div>
  );
}
