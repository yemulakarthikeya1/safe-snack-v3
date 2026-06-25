import Image from "next/image";
import { getBundles } from "@/lib/queries";
import { inr } from "@/lib/format";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata = { title: "Healthy Bundles | SafeSnack" };
export const revalidate = 60;

export default async function BundlesPage() {
  const bundles = await getBundles();
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
      <div className="w-full">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-bold uppercase tracking-widest text-white/60">Curated combinations</p>
          <h1 className="mt-4 text-5xl font-bold tracking-tight text-white sm:text-6xl text-glow">A fuller shelf, one simple choice.</h1>
          <p className="mt-5 text-lg text-white/80 mx-auto">Explore grouped picks built for discovery, gifting, and better-value restocking.</p>
        </div>
        <div className="relative mt-12 min-h-[380px] overflow-hidden rounded-3xl md:min-h-[560px] glass-panel p-0 border-white/20">
          <Image src="/images/safesnack/bundle-feature.png" alt="SafeSnack bundle range with cookies, chocolate, nuts and beetroot chips" fill priority sizes="100vw" className="object-cover hover:scale-105 transition-transform duration-700" />
        </div>

        {bundles.length === 0 ? (
          <div className="mt-10"><EmptyState title="Bundles are being prepared" body="Browse individual products while the next bundle range is assembled." href="/products" action="Shop products" /></div>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {bundles.map((bundle, index) => (
              <article key={bundle.id} className={`glass-card flex flex-col justify-between min-h-[16rem] p-8 md:p-10 ${index % 3 === 0 ? "md:col-span-2" : ""}`}>
                <div>
                  <p className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-clay bg-clay/10 border border-clay/20 backdrop-blur-md">Bundle</p>
                  <h2 className="mt-5 max-w-xl text-3xl font-bold text-white group-hover:text-glow">{bundle.name}</h2>
                  <p className="mt-4 max-w-xl leading-relaxed text-white/60">{bundle.description}</p>
                </div>
                <p className="mt-8 text-3xl font-extrabold tabular-nums text-white">{inr(bundle.price)}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
