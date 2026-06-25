import Link from "next/link";
import { inr } from "@/lib/format";
import { priceFrom, primaryImage, type Product } from "@/lib/queries";
import { ClientImage } from "@/components/ui/ClientImage";

export function ProductCard({ product }: { product: Product }) {
  const img = primaryImage(product);

  return (
    <Link href={`/products/${product.slug}`} className="group block h-full">
      <div className="glass-card flex h-full flex-col p-4">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-white/5">
          {img ? (
            <ClientImage
              src={img}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              fallback={<Fallback name={product.name} />}
            />
          ) : (
            <Fallback name={product.name} />
          )}
          {product.brand?.is_house_brand && (
            <span className="absolute left-3 top-3 rounded-full backdrop-blur-md bg-white/20 border border-white/30 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              SafeSnack Original
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col pt-5 px-1">
          {product.dietary_tags?.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {product.dietary_tags.slice(0, 2).map((tag) => (
                <span key={tag} className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/80">
                  {tag}
                </span>
              ))}
            </div>
          )}
          <h3 className="text-xl font-display font-medium leading-tight text-white transition-colors group-hover:text-clay text-glow">
            {product.name}
          </h3>
          <div className="mt-auto flex items-center justify-between pt-5">
            <span className="font-bold tabular-nums text-white text-lg">{inr(priceFrom(product))}</span>
            <span className="flex items-center justify-center rounded-full bg-white/10 w-9 h-9 transition-all group-hover:bg-clay group-hover:text-white border border-white/10 group-hover:border-transparent">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function Fallback({ name }: { name: string }) {
  return (
    <div className="flex h-full items-center justify-center bg-white/5 p-8 text-center">
      <div>
        <span className="text-5xl font-display font-light text-white/20">SS</span>
      </div>
    </div>
  );
}
