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
      <main className="bg-gradient-to-b from-slate-50 to-white">
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-base font-semibold uppercase tracking-[0.2em] text-emerald-600">Products</p>
            <h1 className="mt-4 !text-5xl font-bold leading-tight tracking-tight text-slate-900 md:!text-7xl">
              Enterprise systems. One platform.
            </h1>
            <p className="mt-5 !text-lg leading-8 text-slate-600 md:!text-xl">
              Browse all ScoopWorks modules and open a dedicated page for each product.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={product.image || "/images/icon-01.svg"}
                    alt={`${product.name} icon`}
                    width={72}
                    height={72}
                    className="h-14 w-14 rounded-lg bg-slate-50 p-2 object-contain"
                  />
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">{product.name}</p>
                </div>
                <h2 className="mt-5 !text-2xl font-semibold leading-snug text-slate-900 md:!text-3xl">{product.title}</h2>
                <p className="mt-3 !text-base leading-7 text-slate-600 md:!text-lg">{product.description}</p>
                <span className="mt-6 inline-flex items-center !text-base font-semibold text-slate-900 group-hover:text-emerald-700">
                  View details
                </span>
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
