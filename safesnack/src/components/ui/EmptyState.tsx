import Link from "next/link";

export function EmptyState({ title, body, href, action }: { title: string; body: string; href?: string; action?: string }) {
  return (
    <div className="glass-panel px-6 py-16 text-center">
      <p className="text-3xl font-display font-bold text-white text-glow">{title}</p>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/70">{body}</p>
      {href && action && <Link href={href} className="btn-secondary mt-8">{action}</Link>}
    </div>
  );
}
