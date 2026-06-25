import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getProductBySlug, getProducts, priceFrom } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";
import { VariantPicker } from "@/components/ui/VariantPicker";
import { ProductCard } from "@/components/ui/ProductCard";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { ClientImage } from "@/components/ui/ClientImage";
import { inr } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return { title: "Not found" };
  return { title: `${p.name} | SafeSnack`, description: p.description ?? undefined };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const tracker = await createClient();
  
  // Trigger analytics view insertion asynchronously (non-blocking)
  (async () => {
    try {
      await tracker.from("analytics_event").insert({ type: "PRODUCT_VIEW", product_id: product.id });
    } catch {}
  })();

  // Fetch user, reviews, and related products in parallel
  const [userRes, reviewsRes, relatedProducts] = await Promise.all([
    tracker.auth.getUser(),
    tracker.from("review")
      .select("rating,title,body,verified_purchase,created_at,profile:user_id(name)")
      .eq("product_id", product.id)
      .order("created_at", { ascending: false }),
    getProducts({ category: product.category?.slug }).then(all => all.filter((p) => p.id !== product.id).slice(0, 4))
  ]);

  const user = userRes.data?.user;
  const reviews = reviewsRes.data;
  const reviewList = reviews ?? [];
  const avg = reviewList.length ? reviewList.reduce((s, r) => s + r.rating, 0) / reviewList.length : 0;

  const gallery = product.product_image.length ? product.product_image : [];
  const related = relatedProducts;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: product.brand?.name,
    offers: { "@type": "Offer", price: priceFrom(product), priceCurrency: "INR" },
    aggregateRating: product.rating ? { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: 1 } : undefined,
  };

  return (
    <main className="relative w-full max-w-7xl mx-auto px-4 py-12 md:py-16">
      <div>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
        {/* Gallery */}
        <div className="flex flex-col gap-4">
          <div className="glass-panel aspect-square overflow-hidden p-2">
            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-white/5">
              {gallery[0] ? (
                <ClientImage
                  src={gallery[0].url}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  fallback={<div className="flex h-full items-center justify-center p-8 text-center text-4xl font-display font-light text-white/20">{product.name}</div>}
                />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center text-4xl font-display font-light text-white/20">{product.name}</div>
              )}
            </div>
          </div>
          {gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {gallery.slice(1, 5).map((g, i) => (
                <div key={i} className="glass-card aspect-square overflow-hidden p-1">
                  <ClientImage
                    src={g.url}
                    alt=""
                    className="h-full w-full rounded-2xl object-cover"
                    fallback={<div className="h-full w-full rounded-2xl bg-white/10" />}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="h-fit lg:sticky lg:top-28">
          {product.brand?.is_house_brand && (
            <span className="inline-flex items-center rounded-full border border-clay/30 bg-clay/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-clay shadow-sm backdrop-blur-md mb-4">
              SafeSnack original
            </span>
          )}
          <h1 className="mt-2 text-5xl md:text-6xl font-display font-bold leading-[1.05] tracking-tight text-white text-glow">
            {product.name}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-white/70 font-light max-w-xl">
            {product.description}
          </p>
          
          {product.dietary_tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {product.dietary_tags.map((t) => (
                <span key={t} className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-white/90 shadow-sm backdrop-blur-md">
                  {t}
                </span>
              ))}
            </div>
          )}
          
          <div className="mt-8">
            <VariantPicker productName={product.name} variants={product.variant} />
          </div>
          <div className="mt-4"><WishlistButton productId={product.id} /></div>

          <div className="mt-12 space-y-4">
            <Story title="Benefits" body={product.benefits} />
            <Story title="Our Story" body={product.story} />
            <Story title="Featured Ingredients" body={product.featured_ingredients} />
            <Story title="Serving Suggestions" body={product.serving_suggestions} />
            <Story title="Ingredients" body={product.ingredients} />
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-24 pt-16">
        <div className="flex items-baseline gap-4 mb-8">
          <h2 className="text-4xl font-display font-bold text-white text-glow">Reviews</h2>
          {reviewList.length > 0 && (
            <span className="text-base text-white/60 font-medium">
              <span className="text-clay">★</span> {avg.toFixed(1)} · {reviewList.length} review{reviewList.length > 1 ? "s" : ""}
            </span>
          )}
        </div>

        <div className="glass-panel p-8 md:p-12">
          <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              {reviewList.length === 0 && <p className="text-base text-white/50 font-light">No reviews yet. Be the first.</p>}
              {reviewList.map((r, i) => (
                <figure key={i} className="glass-card p-6 border-white/10 hover:border-white/20">
                  <figcaption className="flex items-center gap-3 text-sm">
                    <span className="text-clay tracking-widest">{"★".repeat(r.rating)}<span className="text-white/20">{"★".repeat(5 - r.rating)}</span></span>
                    <span className="font-semibold text-white/90">{(r.profile as unknown as { name: string | null } | null)?.name ?? "Customer"}</span>
                    {r.verified_purchase && (
                      <span className="inline-flex items-center rounded-full border border-clay/20 bg-clay/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-clay">
                        Verified
                      </span>
                    )}
                  </figcaption>
                  {r.title && <p className="mt-4 text-lg font-display font-semibold text-white">{r.title}</p>}
                  {r.body && <p className="mt-2 text-sm leading-relaxed text-white/70">{r.body}</p>}
                </figure>
              ))}
            </div>

            <div className="h-fit lg:sticky lg:top-28">
              {user ? (
                <div className="glass-card p-6 border-white/10">
                  <h3 className="font-display font-semibold text-xl text-white mb-4">Write a review</h3>
                  <ReviewForm productId={product.id} />
                </div>
              ) : (
                <div className="glass-card p-6 text-center border-white/10">
                  <p className="text-sm text-white/70 leading-relaxed">
                    <Link href={`/login?next=/products/${product.slug}`} className="text-clay hover:text-white transition-colors font-bold border-b border-clay/30 hover:border-white">Sign in</Link> to write a review.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="text-4xl font-display font-bold text-white text-glow mb-10">Frequently bought together</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="sr-only">{inr(priceFrom(product))}</p>
      <Link href="/products" className="mt-16 inline-flex min-h-11 items-center text-sm font-bold text-white/60 hover:text-white transition-colors">
        ← Back to shop
      </Link>
      </div>
    </main>
  );
}

function Story({ title, body }: { title: string; body: string | null }) {
  if (!body) return null;
  return (
    <div className="glass-card p-6 border-white/10 hover:border-white/20">
      <h3 className="font-display font-semibold text-lg text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/70">{body}</p>
    </div>
  );
}
