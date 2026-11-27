// A hatched box standing in for an image or piece of content we don't have yet.
export default function Placeholder({ label, note, className = "" }) {
  return (
    <div className={`placeholder flex flex-col items-center justify-center p-6 text-center ${className}`}>
      <p className="caps text-sm text-ink/60">{label}</p>
      {note && <p className="mt-2 max-w-[22ch] text-xs text-mute">{note}</p>}
    </div>
  );
}
