import { Camera } from 'lucide-react';

interface PhotoPlaceholderProps {
  label: string;
  aspect?: string;
  note?: string;
}

export function PhotoPlaceholder({
  label,
  aspect = 'aspect-[16/10]',
  note,
}: PhotoPlaceholderProps) {
  return (
    <div
      className={`${aspect} w-full rounded-2xl bg-[#F4F7F5] flex flex-col items-center justify-center p-6 text-center`}
      role="img"
      aria-label={label}
    >
      <Camera className="h-6 w-6 text-[#157A56]/60 mb-3" />
      <p className="text-xs font-semibold text-[#0B3D2E]">[PLACEHOLDER: {label}]</p>
      {note && <p className="mt-1.5 text-xs text-[#526059] max-w-sm">{note}</p>}
    </div>
  );
}
