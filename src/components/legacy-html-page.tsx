"use client";

import Script from "next/script";
import { useEffect } from "react";

type LegacyHtmlPageProps = {
  bodyAttributes: Record<string, string>;
  bodyClass: string;
  bodyInnerHtml: string;
  inlineScripts: string[];
};

function scriptId(script: string): string {
  let checksum = 0;
  for (let index = 0; index < script.length; index += 1) {
    const codePoint = script.codePointAt(index) ?? 0;
    checksum = (checksum + codePoint * (index + 1)) % 1000000007;
  }
  return `legacy-inline-script-${checksum}`;
}

export default function LegacyHtmlPage({
  bodyAttributes,
  bodyClass,
  bodyInnerHtml,
  inlineScripts,
}: Readonly<LegacyHtmlPageProps>) {
  useEffect(() => {
    const previousValues = new Map<string, string | null>();

    Object.entries(bodyAttributes).forEach(([key, value]) => {
      previousValues.set(key, document.body.getAttribute(key));
      document.body.setAttribute(key, value);
    });

    const previousClassName = document.body.className;
    if (bodyClass) {
      document.body.className = bodyClass;
    }

    return () => {
      Object.keys(bodyAttributes).forEach((key) => {
        const oldValue = previousValues.get(key);
        if (oldValue === null || oldValue === undefined) {
          document.body.removeAttribute(key);
        } else {
          document.body.setAttribute(key, oldValue);
        }
      });
      document.body.className = previousClassName;
    };
  }, [bodyAttributes, bodyClass]);

  useEffect(() => {
    const moonIcons = Array.from(
      document.querySelectorAll<HTMLImageElement>('img[src*="icon-moon.svg"]'),
    );

    moonIcons.forEach((icon) => {
      const darkToggleWrap = icon.closest(".pc.h.io.pa.ra") as HTMLElement | null;
      if (darkToggleWrap) {
        darkToggleWrap.style.display = "none";
      }
    });
  }, [bodyInnerHtml]);

  useEffect(() => {
    let destroyed = false;
    let swiperInstance: { destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void } | null =
      null;

    const initTestimonialSwiper = async () => {
      const container = document.querySelector(".testimonial-01");
      if (!container || container.classList.contains("swiper-initialized")) {
        return;
      }

      const [{ default: Swiper }, { Navigation, Pagination, Autoplay }] = await Promise.all([
        import("swiper"),
        import("swiper/modules"),
      ]);

      if (destroyed) {
        return;
      }

      swiperInstance = new Swiper(".testimonial-01", {
        modules: [Navigation, Pagination, Autoplay],
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        speed: 700,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
      });
    };

    void initTestimonialSwiper();

    return () => {
      destroyed = true;
      swiperInstance?.destroy(true, true);
    };
  }, [bodyInnerHtml]);

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: bodyInnerHtml }} />
      {inlineScripts.map((script) => (
        <Script
          key={scriptId(script)}
          id={scriptId(script)}
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: script }}
        />
      ))}
    </>
  );
}
