import Image from "next/image";
import Link from "next/link";

export default function SiteCta() {
  return (
    <section className="i pg gh ji">
      <Image
        className="h p q"
        src="/images/shape-16.svg"
        alt="Bg Shape"
        width={1920}
        height={1080}
        unoptimized
      />

      <div className="bb ye i z-10 ki xn dr">
        <div className="tc uf sn tn un gg">
          <div className="animate_left to/2">
            <h2 className="fk vj zp pr lk ac">Ready to transform your business operations?</h2>
            <p className="lk">
              Join leading enterprises using ScoopWorks to reduce operational complexity, improve
              cross-team visibility, and accelerate growth.
            </p>
          </div>
          <div className="animate_right bf">
            <Link href="/#support" className="vc ek kk hh rg ol il cm gi hi">
              Get Started Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
