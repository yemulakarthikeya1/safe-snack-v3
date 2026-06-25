import Image from "next/image";
import Link from "next/link";
import { publicClient } from "@/lib/supabase/public";
import { getOriginals } from "@/lib/queries";
import { ProductCard } from "@/components/ui/ProductCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const revalidate = 60;

const TRUST = ["Sugar-free choices", "Diabetic-friendly range", "Ingredient-first curation", "Hyderabad delivery"];
const DIETS = [
  { title: "Diabetic-friendly", body: "Explore products selected for people making more careful sugar choices.", href: "/products?tag=diabetic" },
  { title: "Keto", body: "Low-carb snacks for routines that need fewer compromises.", href: "/products?tag=keto" },
  { title: "Vegan", body: "Plant-based picks with clear ingredient information.", href: "/products?tag=vegan" },
  { title: "Sugar-free", body: "Everyday treats without added sugar.", href: "/products?tag=sugar-free" },
];
const INGREDIENTS = [
  ["Maltitol and maltodextrin", "Monk fruit and stevia"],
  ["Palm oil and trans fats", "Nut fats and better oils"],
  ["Refined flour", "Almond flour and millets"],
];
const FAQ = [
  ["What makes SafeSnack different?", "SafeSnack brings sugar-free, diabetic-friendly, keto, and clean-label options into one carefully organized store."],
  ["Do you deliver across Hyderabad?", "Delivery availability and timing depend on your saved pincode. Checkout shows the current service area, fee, and estimate."],
  ["Can I shop by dietary need?", "Yes. Use catalog filters for diabetic-friendly, keto, vegan, and sugar-free products."],
  ["Where can I see complete ingredients?", "Each product page includes available ingredients, benefits, serving suggestions, and dietary tags."],
];

export default async function Home() {
  const sb = publicClient();
  const [{ data: hc }, originals] = await Promise.all([
    sb.from("homepage_content").select("*").eq("id", 1).single(),
    getOriginals(),
  ]);
  const featured = originals.slice(0, 4);
  const heroTitle = hc?.hero_title || "Snacks that fit real life.";
  const heroSubtitle = hc?.hero_subtitle || "Sugar-free and diet-conscious picks, curated in Hyderabad with ingredients kept clear.";
  const heroCta = hc?.hero_cta || "Shop snacks";

  return (
    <main className="relative w-full max-w-7xl mx-auto px-4 pb-24">
      {/* Hero Section */}
      <section className="grid min-h-[calc(100dvh-7rem)] items-center gap-12 pt-10 pb-20 lg:grid-cols-[1fr_1fr]">
        <FadeIn>
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80 mb-6 shadow-sm backdrop-blur-md">
              SafeSnack Hyderabad
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.05] tracking-tight text-white text-glow">
              {heroTitle}
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-white/80 font-light max-w-xl">
              {heroSubtitle}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/products" className="btn-shimmer">{heroCta}</Link>
              <Link href="/bundles" className="btn-secondary">Explore bundles</Link>
            </div>
          </div>
        </FadeIn>
        <FadeIn direction="scale" delay={100}>
          <div className="glass-panel relative min-h-[420px] overflow-hidden lg:min-h-[640px] group">
            <Image
              src="/images/safesnack/hero-snack-window.png"
              alt="SafeSnack beetroot chips with snack ingredients"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Ambient overlay for image */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
            
            <div className="absolute bottom-6 right-6 max-w-[240px] rounded-2xl bg-white/10 p-5 backdrop-blur-xl border border-white/20 shadow-glass">
              <p className="text-sm font-bold text-white">Made to be chosen clearly.</p>
              <p className="mt-2 text-xs leading-relaxed text-white/70">Dietary tags, variants, ingredients, and pricing stay easy to scan.</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Trust Strip */}
      <section className="glass-panel my-12 hidden md:block">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {TRUST.map((item) => (
            <p key={item} className="flex min-h-[5rem] items-center justify-center px-4 text-center text-xs font-bold uppercase tracking-widest text-white/70">
              {item}
            </p>
          ))}
        </div>
      </section>

      {/* Originals Shelf */}
      <section className="py-20 lg:py-28">
        <FadeIn>
          <div className="max-w-2xl mb-12">
            <p className="text-clay font-bold tracking-widest uppercase text-sm mb-3">SafeSnack Originals</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white text-glow mb-4">Start with our own shelf.</h2>
            <p className="text-lg text-white/70">House-brand products get first place, with clean product details and no visual clutter.</p>
          </div>
        </FadeIn>
        {featured.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            {featured.map((product, index) => (
              <FadeIn key={product.id} delay={index * 50} className="h-full">
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <div className="glass-panel p-8 text-center">
            <p className="font-display font-bold text-xl text-white">Originals are being stocked.</p>
            <Link href="/products" className="mt-4 inline-block text-sm font-bold text-clay border-b border-clay/30 pb-1 hover:border-clay transition-colors">Browse all products</Link>
          </div>
        )}
      </section>

      {/* Ingredients */}
      <section className="py-20 lg:py-28">
        <div className="glass-panel grid overflow-hidden lg:grid-cols-2">
          <div className="relative min-h-[440px] group">
            <Image 
              src="/images/safesnack/ingredients-flatlay.png" 
              alt="Almonds, cocoa, millet flour, stevia and other snack ingredients" 
              fill 
              sizes="(max-width: 1024px) 100vw, 50vw" 
              className="object-cover transition-transform duration-1000 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-14 lg:p-20 relative z-10">
            <div className="mb-10">
              <p className="text-clay font-bold tracking-widest uppercase text-sm mb-3">Ingredient clarity</p>
              <h2 className="text-4xl font-display font-bold text-white text-glow mb-4">What leaves matters too.</h2>
              <p className="text-lg text-white/70">A quick way to understand the ingredient direction behind cleaner snacking.</p>
            </div>
            
            <div className="space-y-4">
              {INGREDIENTS.map(([avoid, choose]) => (
                <div key={avoid} className="glass-card grid gap-4 p-5 sm:grid-cols-2 border border-white/10 hover:border-white/20">
                  <div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-white/40">Less of</span>
                    <p className="mt-1 font-medium text-white/80">{avoid}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-clay">Look for</span>
                    <p className="mt-1 font-medium text-white">{choose}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shop your way / Diets */}
      <section className="py-20 lg:py-28">
        <div className="max-w-2xl mb-12">
          <p className="text-clay font-bold tracking-widest uppercase text-sm mb-3">Shop your way</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white text-glow mb-4">One store. Different needs.</h2>
          <p className="text-lg text-white/70">Choose a dietary path without learning a new interface.</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          {DIETS.map((diet, index) => (
            <FadeIn key={diet.title} delay={index * 50}>
              <Link href={diet.href} className="glass-card group flex flex-col justify-between min-h-64 p-8 md:p-10">
                <div>
                  <h3 className="text-3xl font-display font-bold text-white group-hover:text-glow transition-all">{diet.title}</h3>
                  <p className="mt-4 max-w-sm leading-relaxed text-white/70">{diet.body}</p>
                </div>
                <div className="mt-10 flex items-center justify-between">
                  <span className="font-bold text-clay tracking-wide">Browse range</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all group-hover:bg-clay group-hover:-rotate-45">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Bundles */}
      <section className="py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div className="glass-panel relative min-h-[420px] overflow-hidden lg:min-h-[620px] group">
            <Image 
              src="/images/safesnack/bundle-feature.png" 
              alt="SafeSnack bundle selection with cookies, chocolate, nuts and beetroot chips" 
              fill 
              sizes="(max-width: 1024px) 100vw, 58vw" 
              className="object-cover transition-transform duration-1000 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          </div>
          <div className="lg:pl-8">
            <p className="text-clay font-bold tracking-widest uppercase text-sm mb-3">Bundles</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white text-glow mb-4">A better stocked snack shelf.</h2>
            <p className="text-lg text-white/70 mb-8">Curated combinations make it easier to try more while keeping one clear checkout.</p>
            <Link href="/bundles" className="btn-shimmer">See bundles</Link>
          </div>
        </div>
      </section>

      {/* Local roots */}
      <section className="py-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <div className="glass-panel flex flex-col justify-center p-8 md:p-14">
            <p className="text-clay font-bold tracking-widest uppercase text-sm mb-3">Local roots</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white text-glow mb-4">Prepared with care in Hyderabad.</h2>
            <p className="text-lg text-white/70 mb-10">Our storefront connects thoughtful product curation with local service and a direct line to SafeSnack.</p>
            <a href="https://www.instagram.com/safesnack.in/" target="_blank" rel="noreferrer" className="btn-secondary w-fit">Visit Instagram</a>
          </div>
          <div className="glass-panel relative min-h-[480px] overflow-hidden group">
            <Image 
              src="/images/safesnack/brand-kitchen.png" 
              alt="Baker preparing a fresh batch in a clean kitchen" 
              fill 
              sizes="(max-width: 1024px) 100vw, 60vw" 
              className="object-cover transition-transform duration-1000 group-hover:scale-105" 
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28">
        <div className="glass-panel p-8 md:p-16 grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white text-glow mb-4">Questions, answered plainly.</h2>
            <p className="text-lg text-white/70">Useful details before you choose a snack.</p>
          </div>
          <div className="divide-y divide-white/10">
            {FAQ.map(([question, answer]) => (
              <details key={question} className="group py-6">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-5 text-xl font-display font-medium text-white transition-colors hover:text-clay">
                  {question}
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-lg font-normal text-clay transition-all group-open:rotate-45 group-open:bg-clay group-open:text-white">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 pb-2 pr-10 leading-relaxed text-white/60 font-light">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center lg:py-36">
        <h2 className="mx-auto max-w-4xl text-6xl md:text-8xl font-display font-bold leading-[1.05] tracking-tight text-white text-glow">
          Find your next safe snack.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-xl text-white/70 font-light">
          Browse by category, dietary preference, or product name.
        </p>
        <div className="mt-12">
          <Link href="/products" className="btn-shimmer text-lg h-14 px-10">Shop snacks</Link>
        </div>
      </section>
    </main>
  );
}
