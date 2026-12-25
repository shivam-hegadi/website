export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block font-sans text-xs px-2 py-0.5 border border-line text-inklight rounded-sm">
      {children}
    </span>
  );
}
