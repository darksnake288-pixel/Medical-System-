"use client";

import Image from "next/image";

export default function Services() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const tools = [
    { id: 1, name: "Cardiology", image: "/images/ser1.png" },
    { id: 2, name: "Gastroenterology", image: "/images/ser2.png" },
    { id: 3, name: "Dermatology", image: "/images/ser3.png" },
    { id: 4, name: "Nephrology", image: "/images/ser4.png" },
    { id: 5, name: "Dentistry", image: "/images/ser5.png" },
    { id: 6, name: "Pulmonology", image: "/images/ser6.png" },
    { id: 7, name: "Maxillofacial", image: "/images/ser7.png" },
    { id: 8, name: "Gynecology", image: "/images/ser8.png" },
    { id: 9, name: "Genetics", image: "/images/ser9.png" },
    { id: 10, name: "Ophthalmology", image: "/images/ser10.png" },
  ];

  const packages = [
    {
      id: "basic-199",
      price: "199",
      planName: "Basic Plan",
      featured: false,
      features: [
        "Medical Insurance",
        "No Family Coverage",
        "Dental Services",
        "No Cosmetic Surgery",
        "No Pharmacy",
      ],
      description:
        "Lorem ipsum dolor sit amet, conse ctetuer adipi scing elit. Nam cursus. Morbi ut mi. Nullam enim leo dolor sit amet.",
    },
    {
      id: "special-399",
      price: "399",
      planName: "Special Plan",
      featured: true,
      features: [
        "Medical Insurance",
        "No Family Coverage",
        "Dental Services",
        "No Cosmetic Surgery",
        "No Pharmacy",
      ],
      description:
        "Lorem ipsum dolor sit amet, conse ctetuer adipi scing elit. Nam cursus. Morbi ut mi. Nullam enim leo dolor sit amet.",
    },
    {
      id: "basic-499",
      price: "499",
      planName: "Basic Plan",
      featured: false,
      features: [
        "Medical Insurance",
        "No Family Coverage",
        "Dental Services",
        "No Cosmetic Surgery",
        "No Pharmacy",
      ],
      description:
        "Lorem ipsum dolor sit amet, conse ctetuer adipi scing elit. Nam cursus. Morbi ut mi. Nullam enim leo dolor sit amet.",
    },
  ];
  const images = [
    {
        id:1,
        image:"/images/partners-icon-1.jpg"
    },
    {
        id:2,
        image:"/images/partners-icon-2.jpg"
    },
    {
        id:3,
        image:"/images/partners-icon-3.jpg"
    },
    {
        id:4,
        image:"/images/partners-icon-4.jpg"
    },
    {
        id:5,
        image:"/images/partners-icon-5.jpg"
    },
    {
        id:6,
        image:"/images/partners-icon-6.jpg"
    }
  ]

  return (
    <section>
      <div className="relative">
        <Image
          src="/images/cover-about.jpg"
          width={1200}
          height={400}
          alt="Medical team"
          priority
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:h-[420px]"
        />
        <div className="absolute inset-0 flex items-center px-5 sm:px-10 md:px-16 lg:px-24">
          <h1 className="text-3xl font-quicksand font-bold text-blue-900 sm:text-4xl md:text-5xl">
            Services
          </h1>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center px-4 py-10 text-center sm:py-14">
        <h2 className="my-3 text-3xl font-bold sm:my-5 sm:text-4xl md:text-5xl">
          Our <span className="text-sky-500">Medical</span> Services
        </h2>
        <p className="text-base text-gray-600 sm:text-lg">
          Best clinic with over 18 years of experience
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {tools.map((item) => (
            <li
              key={item.id}
              className="flex min-h-36 flex-col items-center justify-center rounded-full px-2 py-4 text-center transition-colors hover:cursor-pointer hover:bg-blue-950 hover:text-yellow-500 sm:min-h-40"
            >
              <Image
                src={item.image}
                width={200}
                height={200}
                alt=""
                className="h-20 w-20 transition-transform duration-500 ease-in-out hover:rotate-360 sm:h-24 sm:w-24"
              />
              <h3 className="mt-2 text-sm sm:text-base">{item.name}</h3>
            </li>
          ))}
        </ul>
      </div>

      <section className="relative w-full bg-white pb-12 sm:pb-20">
      {/* الخلفية الكحلية العلوية */}
      <div className="relative bg-[#1b2956] px-4 pb-36 pt-12 text-center text-white sm:pb-44 sm:pt-14">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Our <span className="text-[#00b4b4]">Medical</span> Packages
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-300">
            Health Insurance Plans for Everyone
          </p>
        </div>
      </div>

      {/* شبكة الكروت المتداخلة مع الخلفية الكحلية */}
      <div className="relative z-10 mx-auto -mt-28 max-w-6xl px-4 sm:-mt-32 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch lg:grid-cols-3 lg:gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between rounded-xl px-7 py-10 text-center transition-transform duration-300 hover:-translate-y-1 ${
                pkg.featured
                  ? "bg-[#00b0b2] text-white shadow-[0_16px_40px_rgba(0,176,178,0.28)]"
                  : "bg-white text-[#1b2956] shadow-[0_12px_35px_rgba(15,23,42,0.08)]"
              }`}
            >
              <div>
                {/* السعر */}
                <div className="flex items-start justify-center font-bold leading-none">
                  <span
                    className={`mt-1.5 mr-0.5 text-lg sm:text-xl font-semibold ${
                      pkg.featured ? "text-white/90" : "text-[#00b0b2]"
                    }`}
                  >
                    $
                  </span>
                  <span
                    className={`text-4xl sm:text-5xl tracking-tight ${
                      pkg.featured ? "text-white" : "text-[#1b2956]"
                    }`}
                  >
                    {pkg.price}
                  </span>
                </div>

                {/* اسم الباقة */}
                <p
                  className={`mt-3 text-xs sm:text-sm font-medium ${
                    pkg.featured ? "text-white/90" : "text-gray-400"
                  }`}
                >
                  {pkg.planName}
                </p>

                {/* خط فاصل رفيع */}
                <div
                  className={`mx-auto my-6 h-px w-full ${
                    pkg.featured ? "bg-white/25" : "bg-gray-100"
                  }`}
                />

                {/* قائمة المزايا */}
                <ul className="space-y-3.5 text-left mx-auto max-w-[210px]">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-xs sm:text-sm"
                    >
                      <svg
                        className={`w-4 h-4 shrink-0 ${
                          pkg.featured ? "text-white" : "text-[#16a34a]"
                        }`}
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 10.5l3.5 3.5 7.5-8"
                        />
                      </svg>
                      <span
                        className={
                          pkg.featured ? "text-white/95" : "text-gray-500"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* النص الوصفي */}
                <p
                  className={`mt-7 text-xs leading-relaxed ${
                    pkg.featured ? "text-white/85" : "text-gray-400"
                  }`}
                >
                  {pkg.description}
                </p>
              </div>

              {/* زر التفاصيل */}
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  className={`rounded-full px-7 py-3 text-xs sm:text-sm font-medium cursor-pointer active:scale-95 transition-all ${
                    pkg.featured
                      ? "bg-white text-[#1b2956] hover:bg-slate-100 shadow-sm"
                      : "bg-[#1b2956] text-white hover:bg-[#121c3d]"
                  }`}
                >
                  More Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* زر الصعود للأعلى في أسفل اليمين */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-5 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#00b4b4] text-white shadow-lg hover:bg-[#009696] active:scale-95 transition-all cursor-pointer"
      >
        <svg
          className="w-4 h-4"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 12.5l5-5 5 5"
          />
        </svg>
      </button>
      </section>
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <ul className="grid grid-cols-2 items-center justify-items-center gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-6">
          {images.map((item) => (
            <li
              key={item.id}
              className="flex min-h-20 w-full items-center justify-center sm:min-h-24"
            >
              <Image
                src={item.image}
                width={200}
                height={200}
                alt={`Partner logo ${item.id}`}
                className="h-16 w-full max-w-32 object-contain sm:h-20 sm:max-w-36"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}