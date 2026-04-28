"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { products } from "@/lib/products";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();
  const isProductsRoute = pathname === "/products" || pathname.startsWith("/products/");

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/scoopworks-logo-dark.png"
            alt="ScoopWorks Logo"
            width={180}
            height={48}
            unoptimized
            className="h-11 w-auto sm:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <Link href="/" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Home
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setProductsOpen((v) => !v)}
              className={`inline-flex items-center gap-1 text-sm font-medium transition ${
                isProductsRoute || productsOpen ? "text-cyan-700" : "text-slate-700 hover:text-slate-900"
              }`}
            >
              Products
              <svg
                className={`h-4 w-4 transition ${productsOpen ? "rotate-180" : ""}`}
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            {productsOpen && (
              <div className="absolute left-1/2 top-full mt-3 w-[620px] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
                <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                  <Link
                    href="/products"
                    onClick={() => setProductsOpen(false)}
                    className="inline-flex min-h-9 items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700"
                  >
                    All products
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2 p-3">
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      onClick={() => setProductsOpen(false)}
                      className="rounded-xl border border-slate-200 p-3 transition hover:border-cyan-200 hover:bg-cyan-50/40"
                    >
                      <div className="flex items-center gap-3">
                        <Image
                          src={product.image}
                          alt={`${product.name} preview`}
                          width={64}
                          height={48}
                          className="h-10 w-14 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">{product.name}</p>
                          <p className="text-xs text-slate-600">{product.title}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/#systems" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            About
          </Link>
          <Link href="/blog-grid" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Blog
          </Link>
          <Link href="/#support" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Contact
          </Link>
          <Link
            href="/signin"
            className="text-sm font-medium text-slate-700 transition hover:text-slate-900"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="inline-flex min-h-10 items-center rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Get Started
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 lg:hidden"
        >
          Menu
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            <Link href="/" onClick={() => setMenuOpen(false)} className="py-1.5 text-sm text-slate-700">
              Home
            </Link>
            <Link href="/products" onClick={() => setMenuOpen(false)} className="py-1.5 text-sm text-slate-700">
              Products
            </Link>
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                onClick={() => setMenuOpen(false)}
                className="pl-3 text-xs text-slate-600"
              >
                {product.name} - {product.title}
              </Link>
            ))}
            <Link href="/#systems" onClick={() => setMenuOpen(false)} className="py-1.5 text-sm text-slate-700">
              About
            </Link>
            <Link href="/blog-grid" onClick={() => setMenuOpen(false)} className="py-1.5 text-sm text-slate-700">
              Blog
            </Link>
            <Link href="/#support" onClick={() => setMenuOpen(false)} className="py-1.5 text-sm text-slate-700">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
