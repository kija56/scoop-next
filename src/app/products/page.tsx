import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SiteCta from "@/components/site-cta";

export const metadata: Metadata = {
  title: "Products - ScoopWorks",
  description: "Explore ScoopWorks enterprise products.",
};

export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-linear-to-b from-slate-50 to-white">
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-10">
            <div className="max-w-4xl">
              <p className="inline-flex min-h-7 items-center rounded-full border border-cyan-200 bg-cyan-50 px-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-700">
                Products
              </p>
              <h1 className="mt-4 text-5xl font-bold leading-[1.02] tracking-tight text-slate-900 md:text-7xl lg:text-8xl">
                Enterprise systems. One connected platform.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
                Browse all ScoopWorks modules and open a dedicated page for each product.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-slate-50 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                  6 enterprise modules
                </span>
                <span className="inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-slate-50 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                  Built for cross-team operations
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.08)] transition duration-200 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_22px_48px_rgba(15,23,42,0.12)]"
              >
                <div className="relative">
                  <Image
                    src={product.image || "/images/product-erp.png"}
                    alt={`${product.name} preview`}
                    width={720}
                    height={440}
                    className="h-56 w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex min-h-8 items-center rounded-full bg-white/90 px-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
                    {product.name}
                  </span>
                </div>
                <div className="flex h-full flex-col p-6">
                  <h2 className="text-2xl font-semibold leading-snug text-slate-900 md:text-3xl">{product.title}</h2>
                  <p className="mt-3 text-base leading-7 text-slate-600 md:text-lg">{product.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-slate-900 group-hover:text-cyan-700">
                    View details
                    <svg className="h-4 w-4" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M10.4763 6.16664L6.00634 1.69664L7.18467 0.518311L13.6663 6.99998L7.18467 13.4816L6.00634 12.3033L10.4763 7.83331H0.333008V6.16664H10.4763Z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <SiteCta />
      </main>
      <SiteFooter />
    </>
  );
}
