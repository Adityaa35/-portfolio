export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-center">
      <p className="text-sm text-slate-600">
        Designed &amp; built by{" "}
        <span className="grad-text font-semibold">Aditya Rai</span>
        {" "}· {new Date().getFullYear()}
      </p>
      <p className="text-xs text-slate-700 mt-1">
        Next.js · Tailwind CSS · Framer Motion
      </p>
    </footer>
  );
}
