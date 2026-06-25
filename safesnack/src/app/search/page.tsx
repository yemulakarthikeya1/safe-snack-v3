import Link from "next/link";
import { searchProducts } from "@/lib/queries";
import { ProductCard } from "@/components/ui/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata = { title: "Search | SafeSnack" };
const SUGGESTIONS = ["high protein", "low sugar", "diabetic", "keto", "kids snacks"];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const results = q ? await searchProducts(q) : [];

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-12 min-h-[calc(100vh-10rem)]">
      <div className="w-full flex flex-col items-center text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-white/60">Search SafeSnack</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight text-white sm:text-6xl text-glow">What are you craving?</h1>
        <form action="/search" className="mt-10 flex w-full max-w-2xl flex-col gap-4 sm:flex-row">
          <label className="sr-only" htmlFor="site-search">Search products</label>
          <input id="site-search" name="q" defaultValue={q ?? ""} placeholder="Ingredient, goal, or product" className="min-w-0 flex-1 px-6 h-14 rounded-full backdrop-blur-xl bg-white/5 border border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/10 transition-all outline-none" />
          <button className="btn-primary h-14 px-10 rounded-full">Search</button>
        </form>
        <div className="mt-8 flex flex-wrap justify-center gap-3 max-w-3xl">
          {SUGGESTIONS.map((item) => <Link key={item} href={`/search?q=${encodeURIComponent(item)}`} className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white/80 backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/20 hover:text-white hover:border-white/30 transition-all shadow-[0_4px_12px_rgba(0,0,0,0.1)]">{item}</Link>)}
        </div>

        {q && (
          <section className="mt-20 w-full text-left">
            <p className="mb-8 text-sm font-bold tracking-wide uppercase text-white/50">{results.length} result{results.length === 1 ? "" : "s"} for “<span className="text-white">{q}</span>”</p>
            {results.length ? (
              <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4 md:gap-x-8">
                {results.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            ) : (
              <div className="glass-panel p-10 text-center mt-10">
                <EmptyState title="No products found" body="Try a dietary preference, ingredient, or broader product name." href="/products" action="Browse all products" />
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
