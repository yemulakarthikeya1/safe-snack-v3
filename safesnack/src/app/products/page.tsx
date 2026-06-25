import Link from "next/link";
import { getCategories, getProducts } from "@/lib/queries";
import { ProductCard } from "@/components/ui/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";

export const dynamic = "force-dynamic";

const TAGS = ["sugar-free", "keto", "diabetic", "vegan"];

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string; tag?: string }> }) {
  const { category, tag } = await searchParams;
  const [products, categories] = await Promise.all([getProducts({ category, tag }), getCategories()]);
  const active = category || tag;

  const linkClass = (selected: boolean) =>
    "flex min-h-10 items-center rounded-full px-5 text-sm font-semibold transition-all duration-300 " +
    (selected 
      ? "bg-white/20 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] border border-white/30" 
      : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white");

  return (
    <main className="relative w-full max-w-7xl mx-auto px-4 py-12 md:py-16">
      <div>
        <div className="glass-panel p-8 md:p-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-clay font-bold tracking-widest uppercase text-sm mb-3">SafeSnack shelf</p>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white text-glow mb-4">Find your kind of snack.</h1>
            <p className="text-lg text-white/70">Browse by category or dietary preference. Product details stay clear at every step.</p>
          </div>
          <p className="text-base font-medium text-white/60 bg-white/5 px-4 py-2 rounded-full border border-white/10">{products.length} products</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="h-fit space-y-8 lg:sticky lg:top-28">
            <div className="glass-panel p-6">
              <p className="mb-4 text-sm font-bold uppercase tracking-wider text-white/60">Category</p>
              <div className="flex flex-wrap gap-2 lg:grid">
                <Link href={`/products${tag ? `?tag=${tag}` : ""}`} className={linkClass(!category)}>All categories</Link>
                {categories.map((item) => (
                  <Link key={item.slug} href={`/products?category=${item.slug}${tag ? `&tag=${tag}` : ""}`} className={linkClass(category === item.slug)}>
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="glass-panel p-6">
              <p className="mb-4 text-sm font-bold uppercase tracking-wider text-white/60">Dietary preference</p>
              <div className="flex flex-wrap gap-2 lg:grid">
                <Link href={`/products${category ? `?category=${category}` : ""}`} className={linkClass(!tag)}>All dietary</Link>
                {TAGS.map((item) => (
                  <Link key={item} href={`/products?tag=${item}${category ? `&category=${category}` : ""}`} className={linkClass(tag === item)}>
                    {item}
                  </Link>
                ))}
              </div>
            </div>
            
            {active && (
              <Link href="/products" className="flex items-center justify-center w-full min-h-11 rounded-full border border-clay/30 text-sm font-bold text-clay hover:bg-clay/10 transition-colors">
                Clear all filters
              </Link>
            )}
          </aside>

          {products.length === 0 ? (
            <EmptyState title="No matching snacks" body="Clear one or more filters to see the complete SafeSnack range." href="/products" action="Reset filters" />
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-3">
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
