import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "ScoopWorks | Sign In",
};

export default function SignInPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-linear-to-b from-white to-slate-50 pt-32">
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-10">
            <span className="inline-flex min-h-8 items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
              Sign In
            </span>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Access your ScoopWorks workspace
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              The legacy sign-in screen has been retired. Contact our team and we will help you access the
              right environment for your organization.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#support"
                className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-slate-900 px-6 text-base font-semibold text-white shadow-[0_14px_28px_rgba(15,23,42,0.14)] transition hover:bg-slate-800"
              >
                Talk to our team
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-base font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
              >
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
