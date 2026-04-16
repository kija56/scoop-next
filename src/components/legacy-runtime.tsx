import Script from "next/script";

export default function LegacyRuntime() {
  return (
    <>
      {process.env.NODE_ENV !== "production" ? (
        <Script id="suppress-legacy-isotope-debug" strategy="afterInteractive">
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
      ) : null}
      <Script src="/bundle.js" strategy="lazyOnload" />
    </>
  );
}
