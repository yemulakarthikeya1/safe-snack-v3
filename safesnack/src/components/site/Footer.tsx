import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 w-full">
      <div className="glass-panel mx-auto mb-6 max-w-7xl rounded-[2.5rem] p-8 md:p-12">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <p className="text-3xl font-display font-extrabold tracking-[-0.06em] text-white text-glow">
              Safe<span className="text-clay font-medium">Snack</span>
            </p>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Sugar-free snacks selected for clearer choices, better ingredients, and easier Hyderabad delivery.
            </p>
            <Link href="/products" className="btn-secondary mt-7">Shop snacks</Link>
          </div>
          <div className="text-sm">
            <p className="font-display font-semibold text-white text-lg">Shop</p>
            <ul className="mt-4 space-y-3 text-white/60">
              <li><Link href="/products" className="transition hover:text-white">All products</Link></li>
              <li><Link href="/bundles" className="transition hover:text-white">Bundles</Link></li>
              <li><Link href="/search" className="transition hover:text-white">Search</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-display font-semibold text-white text-lg">Account</p>
            <ul className="mt-4 space-y-3 text-white/60">
              <li><Link href="/account" className="transition hover:text-white">My account</Link></li>
              <li><Link href="/account/orders" className="transition hover:text-white">Orders</Link></li>
              <li><Link href="/account/wishlist" className="transition hover:text-white">Wishlist</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-display font-semibold text-white text-lg">Contact</p>
            <ul className="mt-4 space-y-3 text-white/60">
              <li>safesnack1@gmail.com</li>
              <li>+91 97053 16483</li>
              <li>Hyderabad, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:justify-between">
          <span>© 2026 SafeSnack</span>
          <span>Made for better everyday snacking.</span>
        </div>
      </div>
    </footer>
  );
}
