export default function Container({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`rise mx-auto w-full px-5 py-10 ${wide ? "max-w-4xl" : "max-w-2xl"}`}>{children}</div>
  );
}
