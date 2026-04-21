import Link from "next/link";
import { businessConfig } from "@/lib/cars";

export function SiteHeader() {
  return (
    <header className="sticky top-4 z-50 mx-auto mt-4 w-[min(92%,1100px)] rounded-full glass px-5 py-3">
      <nav className="flex items-center justify-between text-sm text-slate-100">
        <Link href="/" className="text-base font-semibold tracking-wide">
          {businessConfig.name}
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <Link href="/cars" className="hover:text-cyan-300 transition-colors">
            Cars
          </Link>
          <Link href="/book" className="hover:text-cyan-300 transition-colors">
            Book
          </Link>
          <a href="#about" className="hover:text-cyan-300 transition-colors">
            About
          </a>
          <a href="#contact" className="hover:text-cyan-300 transition-colors">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
