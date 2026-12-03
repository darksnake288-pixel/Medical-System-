"use client";

import Image from "next/image";

export default function ContactPage() {
  const contactItems = [
    {
      id: "email",
      title: "Email",
      value: "info@yoursite.com",
      href: "mailto:info@yoursite.com",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 7l9 6 9-6"
          />
        </svg>
      ),
    },
    {
      id: "phone",
      title: "Phone",
      value: "+1 (818) 333 44 55",
      href: "tel:+18183334455",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
          />
          <path strokeLinecap="round" d="M15 5a4 4 0 0 1 4 4" />
          <path strokeLinecap="round" d="M15 2a7 7 0 0 1 7 7" />
        </svg>
      ),
    },
    {
      id: "address",
      title: "Address",
      value: "121 King Street, Los Angeles",
      href: null,
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21s-7-6.2-7-11.8a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"
          />
          <circle cx="12" cy="9.2" r="2.2" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <main>
      <div className="relative">
        <Image
          src="/images/cover-about.jpg"
          width={1200}
          height={400}
          alt="Medical team"
          priority
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:h-105"
        />
        <div className="absolute inset-0 flex items-center px-5 sm:px-10 md:px-16 lg:px-24">
          <h1 className="font-quicksand text-3xl font-bold text-blue-900 sm:text-4xl md:text-5xl">
            Contact
          </h1>
        </div>
      </div>

      <section className="bg-slate-50 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#00a9a2]">
              We&apos;re here to help
            </p>
            <h2 className="mt-2 font-quicksand text-3xl font-bold text-[#1a2856] sm:text-4xl">
              Get in touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
              Contact our team by phone, email, or visit us. We look forward to
              hearing from you.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contactItems.map((item) => (
              <li
                key={item.id}
                className="group flex min-w-0 items-center gap-4 rounded-2xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00b8b0] text-[#1a2856] transition-transform duration-300 group-hover:rotate-6 sm:h-14 sm:w-14">
                  {item.icon}
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#1a2856] sm:text-lg">
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 block wrap-break-word text-sm text-gray-600 transition-colors hover:text-[#00a9a2] sm:text-base"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 wrap-break-word text-sm text-gray-600 sm:text-base">
                      {item.value}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <section
            aria-labelledby="contact-form-heading"
            className="mx-auto mt-10 max-w-4xl sm:mt-14"
          >
            <div className="rounded-3xl bg-[#1a2856] px-5 py-7 text-white shadow-xl sm:px-8 sm:py-9 md:px-10 md:py-10">
              <div className="max-w-2xl">
                <h2
                  id="contact-form-heading"
                  className="font-quicksand text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  <span className="text-[#00b8b0]">Get in</span> touch{" "}
                  <span className="text-[#00b8b0]">with us</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Send us a message and our team will get back to you.
                </p>
              </div>

              <form
                onSubmit={(event) => event.preventDefault()}
                className="mt-7 flex flex-col gap-4 sm:mt-8 sm:gap-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <label className="sr-only" htmlFor="contact-name">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your Name (*)"
                    className="h-12 w-full min-w-0 rounded-full bg-white px-5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#00b8b0] sm:px-6"
                  />

                  <label className="sr-only" htmlFor="contact-email">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Your Email (*)"
                    className="h-12 w-full min-w-0 rounded-full bg-white px-5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#00b8b0] sm:px-6"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <label className="sr-only" htmlFor="contact-subject">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Subject"
                    className="h-12 w-full min-w-0 rounded-full bg-white px-5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#00b8b0] sm:px-6"
                  />

                  <div className="relative">
                    <label className="sr-only" htmlFor="contact-department">
                      Department
                    </label>
                    <select
                      id="contact-department"
                      defaultValue="Business Department"
                      className="h-12 w-full appearance-none rounded-full bg-white px-5 pr-11 text-sm text-gray-700 outline-none transition focus:ring-2 focus:ring-[#00b8b0] sm:px-6"
                    >
                      <option value="Business Department">
                        Business Department
                      </option>
                      <option value="Medical Support">Medical Support</option>
                      <option value="Appointments">Appointments</option>
                      <option value="Billing & Insurance">
                        Billing &amp; Insurance
                      </option>
                    </select>

                    <svg
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-700"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 8l4 4 4-4"
                      />
                    </svg>
                  </div>
                </div>

                <label className="sr-only" htmlFor="contact-message">
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Your Message"
                  className="w-full resize-y rounded-3xl bg-white p-5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#00b8b0] sm:p-6"
                />

                <div className="mt-1 flex justify-stretch sm:justify-end">
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-[#00b8b0] px-8 py-3.5 text-sm font-semibold text-[#1a2856] transition-all hover:bg-[#00a39c] active:scale-95 sm:w-auto"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
