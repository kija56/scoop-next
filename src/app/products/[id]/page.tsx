import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, productsById } from "@/lib/products";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SiteCta from "@/components/site-cta";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = productsById[id];

  if (!product) {
    return { title: "Product Not Found - ScoopWorks" };
  }

  return {
    title: `${product.name} - ${product.title} | ScoopWorks`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Readonly<ProductPageProps>) {
  const { id } = await params;
  const product = productsById[id];
  if (!product) notFound();

  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main className="bg-linear-to-b from-slate-50 to-white">
        <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Link href="/products" className="inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:text-slate-900">
              Back to Products
            </Link>
            <p className="mt-6 inline-flex min-h-8 items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-700">{product.name}</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 md:text-6xl lg:text-7xl">{product.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">{product.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-slate-50 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                {product.features.length} core capabilities
              </span>
              <span className="inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-slate-50 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                Enterprise-ready module
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#support"
                className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(15,23,42,0.14)] hover:bg-slate-800"
              >
                Request a demo
              </Link>
              <Link
                href="/products"
                className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                Browse all modules
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_22px_50px_rgba(15,23,42,0.10)]">
            <div className="relative rounded-2xl bg-slate-50">
                <Image
                  src={product.image || "/images/product-erp.png"}
                  alt={`${product.name} illustration`}
                  width={960}
                  height={560}
                  className="h-80 w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-900/45 to-transparent p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/95">{product.name}</p>
                </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">{product.name}</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              What you can do with {product.name}
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">
              Key capabilities designed to help teams move faster with stronger control, better visibility, and more consistent execution.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {product.features.map((feature) => (
              <article
                key={feature}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-base leading-8 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-md md:text-lg"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-cyan-50 text-cyan-700">+</span>
                  <span>{feature}</span>
                </div>
              </article>
          ))}
        </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">Related Modules</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">Explore more products</h2>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
          {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-slate-50 hover:shadow-md"
              >
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">{item.name}</p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-slate-900 md:text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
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
