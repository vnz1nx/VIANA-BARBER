import Image from "next/image";
import { Camera } from "./icons";

interface PhotoSlotProps {
  id: string;
  label: string;
  src?: string;
  className?: string;
}

export default function PhotoSlot({ id, label, src, className = "" }: PhotoSlotProps) {
  const hasPositionClass = /\b(?:absolute|relative|fixed|sticky)\b/.test(className);

  return (
    <div
      className={`${hasPositionClass ? "" : "relative"} overflow-hidden bg-[linear-gradient(135deg,#15110d,#0a0907)] ${className}`}
    >
      {src ? (
        <Image src={src} alt={label} fill unoptimized className="object-cover" />
      ) : (
        <>
          <div className="absolute inset-0">
            <div className="absolute inset-x-0 top-1/2 h-px bg-gold/15" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-gold/15" />
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="font-display text-bone/15 text-7xl italic select-none">V</div>
          </div>
        </>
      )}
      <div className="absolute top-3 left-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold/80">
        <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
        {id}
      </div>
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-bone/45">
        <span>{label}</span>
        <span className="flex items-center gap-1.5">
          <Camera className="text-xs" /> Foto real
        </span>
      </div>
    </div>
  );
}
