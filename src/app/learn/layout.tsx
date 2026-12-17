import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LayoutGrid } from "lucide-react";
import Logo from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Interactive Maths Practice | Intellia360",
  description:
    "Interactive Primary 2 Mathematics practice — explore visual simulations and friendly quizzes across five selected topics.",
};

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-mist">
      <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link href="/" aria-label="Intellia360 – back to site" className="rounded-lg">
            <Logo tone="dark" />
          </Link>
          <nav aria-label="Practice navigation" className="flex items-center gap-2">
            <Link
              href="/learn"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-muted transition-colors hover:bg-mist hover:text-ink"
            >
              <LayoutGrid size={16} /> <span className="hidden sm:inline">All modules</span>
            </Link>
            <Link
              href="/#curriculum"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-semibold text-ink transition-colors hover:border-royal hover:text-royal"
            >
              <ArrowLeft size={16} /> <span className="hidden sm:inline">Back to site</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container-page w-full flex-1 py-8 sm:py-10">{children}</main>

      <footer className="border-t border-line bg-white">
        <div className="container-page py-6 text-center text-xs leading-relaxed text-muted">
          A practice prototype covering selected Primary 2 Mathematics &amp; English topics — not an official AEIS product.
          <br className="hidden sm:block" /> Your progress is saved only in this browser.
        </div>
      </footer>
    </div>
  );
}
