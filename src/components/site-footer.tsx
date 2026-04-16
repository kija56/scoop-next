import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer>
      <div className="bb ze ki xn 2xl:ud-px-0">
        <div className="ji gp">
          <div className="tc uf ap gg fp">
            <div className="animate_top zd/2 to/4">
              <Link href="/">
                <Image
                  src="/images/scoopworks-logo-dark.png"
                  alt="ScoopWorks Logo"
                  width={180}
                  height={48}
                  unoptimized
                  className="om"
                />
                <Image
                  src="/images/scoopworks-logo-light.png"
                  alt="ScoopWorks Logo"
                  width={180}
                  height={48}
                  unoptimized
                  className="xc nm"
                />
              </Link>

              <p className="lc fb">Enterprise systems that scale with your business, from ERP to inventory and beyond.</p>

              <ul className="tc wf cg">
                <li><a href="#!" className="xl">Facebook</a></li>
                <li><a href="#!" className="xl">Twitter</a></li>
                <li><a href="#!" className="xl">LinkedIn</a></li>
                <li><a href="#!" className="xl">Dribbble</a></li>
              </ul>
            </div>

            <div className="vd ro tc sf rn un gg vn">
              <div className="animate_top">
                <h4 className="kk wm tj ec">Quick Links</h4>
                <ul>
                  <li><Link href="/" className="sc xl vb">Home</Link></li>
                  <li><Link href="/products" className="sc xl vb">Products</Link></li>
                  <li><Link href="/#systems" className="sc xl vb">About</Link></li>
                  <li><Link href="/#pricing" className="sc xl vb">Pricing</Link></li>
                </ul>
              </div>

              <div className="animate_top">
                <h4 className="kk wm tj ec">Products</h4>
                <ul>
                  <li><Link href="/products/erp" className="sc xl vb">ERP</Link></li>
                  <li><Link href="/products/hrm" className="sc xl vb">HRM</Link></li>
                  <li><Link href="/products/crm" className="sc xl vb">CRM</Link></li>
                </ul>
              </div>

              <div className="animate_top">
                <h4 className="kk wm tj ec">Resources</h4>
                <ul>
                  <li><a href="#!" className="sc xl vb">Documentation</a></li>
                  <li><a href="#!" className="sc xl vb">API Reference</a></li>
                  <li><Link href="/blog-grid" className="sc xl vb">Blog</Link></li>
                  <li><Link href="/#support" className="sc xl vb">Contact</Link></li>
                </ul>
              </div>

              <div className="animate_top">
                <h4 className="kk wm tj ec">Newsletter</h4>
                <p className="ac qe">Subscribe to receive future updates</p>
                <form action="#!" method="post">
                  <div className="i">
                    <input type="text" placeholder="Email address" className="vd sm _g ch pm vk xm rg gm dm dn gi mi" />
                    <button className="h q fi" type="button" aria-label="Submit newsletter">
                      <svg className="th vm ul" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M3.1175 1.17318L18.5025 9.63484C18.5678 9.67081 18.6223 9.72365 18.6602 9.78786C18.6982 9.85206 18.7182 9.92527 18.7182 9.99984C18.7182 10.0744 18.6982 10.1476 18.6602 10.2118C18.6223 10.276 18.5678 10.3289 18.5025 10.3648L3.1175 18.8265C3.05406 18.8614 2.98262 18.8792 2.91023 18.8781C2.83783 18.8769 2.76698 18.857 2.70465 18.8201C2.64232 18.7833 2.59066 18.7308 2.55478 18.6679C2.51889 18.6051 2.50001 18.5339 2.5 18.4615V1.53818C2.50001 1.46577 2.51889 1.39462 2.55478 1.33174C2.59066 1.26885 2.64232 1.2164 2.70465 1.17956C2.76698 1.14272 2.83783 1.12275 2.91023 1.12163C2.98262 1.12051 3.05406 1.13828 3.1175 1.17318Z"
                          fill=""
                        />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="bh ch pm tc uf sf yo wf xf ap cg fp bj">
          <div className="animate_top">
            <ul className="tc wf gg">
              <li><a href="#!" className="xl">English</a></li>
              <li><a href="#!" className="xl">Privacy Policy</a></li>
              <li><a href="#!" className="xl">Support</a></li>
            </ul>
          </div>
          <div className="animate_top">
            <p>&copy; 2026 ScoopWorks. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
