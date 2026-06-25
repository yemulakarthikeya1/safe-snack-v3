"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const getLinkClass = (path: string) => {
    const base = "relative rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ";
    const active = "bg-white/15 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]";
    const inactive = "text-white/70 hover:text-white hover:bg-white/5";
    
    const isCurrent = path === "/" ? pathname === "/" : pathname?.startsWith(path);
    return base + (isCurrent ? active : inactive);
  };

  return (
    <div className="sticky top-6 z-50 w-full px-4">
      <header className="glass-nav mx-auto flex min-h-16 w-full max-w-4xl items-center justify-between px-3">
        <Link href="/" className="px-3 text-xl font-display font-extrabold tracking-tight text-white transition-all hover:text-clay text-glow" onClick={() => setOpen(false)}>
          Safe<span className="text-clay font-medium">Snack</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          <Link href="/products" className={getLinkClass("/products")}>Shop</Link>
          <Link href="/bundles" className={getLinkClass("/bundles")}>Bundles</Link>
          <Link href="/products?tag=diabetic" className={getLinkClass("/products?tag=diabetic")}>Diabetic</Link>
          <Link href="/search" className={getLinkClass("/search")}>Search</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/account" className="hidden items-center px-4 text-sm font-semibold text-white/70 transition hover:text-white sm:flex">Account</Link>
          <Link href="/cart" className="glass-button glass-button-primary h-10 px-6 text-sm flex items-center justify-center">Cart</Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/20 text-white transition-all hover:bg-white/20 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/></svg>
            )}
          </button>
        </div>
      </header>

      {open && (
        <nav className="glass-nav mx-auto mt-4 grid w-full max-w-4xl gap-2 p-4 md:hidden" aria-label="Mobile navigation">
          <Link href="/products" className={getLinkClass("/products")} onClick={() => setOpen(false)}>Shop</Link>
          <Link href="/bundles" className={getLinkClass("/bundles")} onClick={() => setOpen(false)}>Bundles</Link>
          <Link href="/products?tag=diabetic" className={getLinkClass("/products?tag=diabetic")} onClick={() => setOpen(false)}>Diabetic</Link>
          <Link href="/search" className={getLinkClass("/search")} onClick={() => setOpen(false)}>Search</Link>
          <Link href="/account" className={getLinkClass("/account")} onClick={() => setOpen(false)}>Account</Link>
        </nav>
      )}
    </div>
  );
}
