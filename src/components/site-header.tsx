"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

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
              className="text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Products
            </button>
            {productsOpen && (
              <div className="absolute left-1/2 top-full mt-3 w-[460px] -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <div className="grid grid-cols-2 gap-1">
                  <Link
                    href="/products"
                    className="col-span-2 rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-700 hover:bg-slate-50"
                  >
                    All products
                  </Link>
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      className="rounded-lg px-3 py-2 hover:bg-slate-50"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
                        {product.name}
                      </p>
                      <p className="text-xs text-slate-600">{product.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/#systems" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            About
          </Link>
          <Link href="/#pricing" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Pricing
          </Link>
          <Link href="/blog-grid" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Blog
          </Link>
          <Link href="/#support" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Contact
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
            <Link href="/#pricing" onClick={() => setMenuOpen(false)} className="py-1.5 text-sm text-slate-700">
              Pricing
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
