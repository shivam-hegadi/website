export default function Footer() {
  return (
    <footer className="border-t border-line mt-20">
      <div className="mx-auto max-w-4xl px-5 py-8 flex flex-col sm:flex-row justify-between gap-3 font-mono text-xs text-inklight">
        <p>Shivam Hegadi, built with a soldering iron and too many browser tabs.</p>
        <p>Last rebuilt {new Date().getFullYear()}. Views are my own, bugs are also my own.</p>
      </div>
    </footer>
  );
}
