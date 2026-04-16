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

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = productsById[id];
  if (!product) notFound();

  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main className="bg-gradient-to-b from-slate-50 to-white">
        <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Link href="/products" className="text-sm font-semibold text-slate-700 hover:text-slate-900">
              Back to Products
            </Link>
            <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">{product.name}</p>
            <h1 className="mt-3 !text-5xl font-bold leading-tight tracking-tight text-slate-900 md:!text-7xl">{product.title}</h1>
            <p className="mt-5 max-w-2xl !text-lg leading-8 text-slate-600 md:!text-xl">{product.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#support"
                className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Request a demo
              </Link>
              <Link
                href="/#pricing"
                className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                View pricing
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="rounded-xl bg-slate-50 p-7">
                <Image
                  src={product.image || "/images/icon-01.svg"}
                  alt={`${product.name} illustration`}
                  width={520}
                  height={420}
                  className="mx-auto h-72 w-auto object-contain"
                />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">{product.name}</p>
            <h2 className="mt-3 !text-4xl font-bold tracking-tight text-slate-900 md:!text-5xl">
              What you can do with {product.name}
            </h2>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {product.features.map((feature) => (
              <article
                key={feature}
                className="rounded-xl border border-slate-200 bg-white p-5 !text-base leading-8 text-slate-700 shadow-sm md:!text-lg"
              >
                {feature}
              </article>
          ))}
        </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">Related Modules</p>
            <h2 className="mt-3 !text-4xl font-bold tracking-tight text-slate-900 md:!text-5xl">Explore more products</h2>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
          {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-slate-50 hover:shadow-md"
              >
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">{item.name}</p>
                <h3 className="mt-2 !text-xl font-semibold leading-snug text-slate-900 md:!text-2xl">{item.title}</h3>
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
