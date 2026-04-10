import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scoop",
  description: "Scoop enterprise systems website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="stylesheet" href="/style.css" />
        <link rel="stylesheet" href="/brand-overrides.css" />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col"
        x-data="{ page: 'app', darkMode: true, stickyMenu: false, navigationOpen: false, scrollTop: false }"
      >
        <Script id="suppress-legacy-isotope-debug" strategy="beforeInteractive">
          {`
            (function () {
              var shouldDrop = function (value) {
                return typeof value === "string" && value.indexOf("Bad element for isotope:") === 0;
              };

              var originalDebug = console.debug;
              console.debug = function () {
                if (shouldDrop(arguments && arguments[0])) return;
                return originalDebug.apply(console, arguments);
              };

              var originalLog = console.log;
              console.log = function () {
                if (shouldDrop(arguments && arguments[0])) return;
                return originalLog.apply(console, arguments);
              };

              var originalInfo = console.info;
              console.info = function () {
                if (shouldDrop(arguments && arguments[0])) return;
                return originalInfo.apply(console, arguments);
              };

              var originalWarn = console.warn;
              console.warn = function () {
                if (shouldDrop(arguments && arguments[0])) return;
                return originalWarn.apply(console, arguments);
              };

              var originalError = console.error;
              console.error = function () {
                if (shouldDrop(arguments && arguments[0])) return;
                return originalError.apply(console, arguments);
              };
            })();
          `}
        </Script>
        <Script src="/bundle.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
