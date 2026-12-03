import Image from "next/image";
import Link from "next/link";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#00b8b0] bg-[#14234b] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-16 lg:px-10">
        <div>
          <Link
            href="/"
            aria-label="XtraClinic home"
            className="inline-flex rounded-md bg-white p-2"
          >
            <Image
              src="/images/logo2x.png"
              alt="XtraClinic"
              width={384}
              height={96}
              className="h-auto w-48 object-contain"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300 sm:text-base">
            Caring for your health with experienced professionals and
            compassionate medical support.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#00b8b0] px-6 py-3 text-sm font-semibold text-[#14234b] transition-colors hover:bg-[#20d0c7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book an appointment
          </Link>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-lg font-bold text-white">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {navigationLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-6 items-center text-sm text-slate-300 transition-colors hover:text-[#20d0c7] focus-visible:text-[#20d0c7] sm:text-base"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-bold text-white">Contact Us</h2>
          <ul className="mt-5 space-y-4 text-sm text-slate-300 sm:text-base">
            <li className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 shrink-0 text-[#20d0c7]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21s-7-6.2-7-11.8a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"
                />
                <circle cx="12" cy="9.2" r="2.2" />
              </svg>
              <span>121 King Street, Los Angeles</span>
            </li>
            <li className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 shrink-0 text-[#20d0c7]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 7l9 6 9-6"
                />
              </svg>
              <a
                href="mailto:info@yoursite.com"
                className="break-all transition-colors hover:text-[#20d0c7] focus-visible:text-[#20d0c7]"
              >
                info@yoursite.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 shrink-0 text-[#20d0c7]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                />
              </svg>
              <a
                href="tel:+18183334455"
                className="transition-colors hover:text-[#20d0c7] focus-visible:text-[#20d0c7]"
              >
                +1 (818) 333 44 55
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15 px-5 py-5 text-center sm:px-8">
        <p className="text-xs text-slate-400 sm:text-sm">
          © XtraClinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}