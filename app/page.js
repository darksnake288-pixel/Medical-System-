import { Quicksand } from "next/font/google";
import Image from "next/image";
import { FaFacebook,FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export default function Page() {
  const stats = [
    { value: "15+", label: "Years of Services" },
    { value: "4k", label: "Successful Surgery" },
    { value: "32k", label: "Satisfied Patients" },
  ];
  const services = [
  {
    title: "Birth Control",
    icon: (
      <svg
        className="w-6 h-6 text-[#f59e0b]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M9 3h6v2H9z" strokeLinejoin="round" />
        <path
          d="M7 8c0-1.5 2-3 5-3s5 1.5 5 3v10a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3V8z"
          strokeLinejoin="round"
        />
        <path d="M7 13h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Cold, Cough and Flu",
    icon: (
      <svg
        className="w-6 h-6 text-[#f59e0b]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          d="M12 4a6 6 0 0 0-6 6v3l-2 2v1h2v3h8v-3h2v-1l-2-2v-3a6 6 0 0 0-6-6z"
          strokeLinejoin="round"
        />
        <path d="M16.5 7.5c1.5 1 2 2.5 1.5 4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Primary Care",
    icon: (
      <svg
        className="w-6 h-6 text-[#f59e0b]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z"
          strokeLinejoin="round"
        />
        <path
          d="M12 10.2c-.8-.8-2.2-.2-2.2 1 0 1.2 2.2 2.6 2.2 2.6s2.2-1.4 2.2-2.6c0-1.2-1.4-1.8-2.2-1z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "High Blood Pressure",
    icon: (
      <svg
        className="w-6 h-6 text-[#f59e0b]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          d="M12 4c-4 5.2-6.5 8.5-6.5 11.5a6.5 6.5 0 0 0 13 0C18.5 12.5 16 9.2 12 4z"
          strokeLinejoin="round"
        />
        <path d="M9.5 15.5h5M12 13v5" strokeLinecap="round" />
        <circle cx="17.5" cy="6.5" r="1.5" />
      </svg>
    ),
  },
];
const features = [
  {
    title: "Affordable",
    description:
      "Our price are often lower than they are at the emergency room, we accept most.",
    icon: (
      <svg
        className="w-7 h-7 text-[#fca652]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <circle cx="14" cy="14" r="8" />
        <circle cx="14" cy="14" r="2.2" />
        <path
          d="M14 3v3M14 22v3M3 14h3M22 14h3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Online Registration",
    description:
      "Our wait times are short, and you can save even more time by registering for your visit online.",
    icon: (
      <svg
        className="w-7 h-7 text-[#fca652]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="M12 3h4M14 3v3" strokeLinecap="round" />
        <circle cx="14" cy="16" r="8" />
        <path
          d="M14 12v4l2.5 1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 9.5A9.5 9.5 0 0 1 10 6.8"
          strokeLinecap="round"
        />
        <path
          d="M21.5 9.5a9.5 9.5 0 0 0-3.5-2.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Multiple Locations",
    description:
      "We have several locations in New York and one in Miami Beach.",
    icon: (
      <svg
        className="w-7 h-7 text-[#fca652]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path
          d="M14 24s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="12" r="3" />
        <path d="M14 10.5v1.5l1 0.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Extended Hours",
    description:
      "We're open mornings, evenings, and weekends so that you can see a provider when you need one.",
    icon: (
      <svg
        className="w-7 h-7 text-[#fca652]"
        viewBox="0 0 28 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <rect x="10.5" y="10.5" width="7" height="7" rx="1.2" />
        <path
          d="M14 5a9 9 0 0 1 8.6 6.3"
          strokeLinecap="round"
        />
        <path
          d="M20.3 10.4l2.3 1 1-2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 23a9 9 0 0 1-8.6-6.3"
          strokeLinecap="round"
        />
        <path
          d="M7.7 17.6l-2.3-1-1 2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];
const profiles =[
  {
    id:1,
    name:"Elizabeth Folk",
    discription:"Elizabeth Folk, M.D is a highly compassionate physician.",
    image:"/images/team1.jpg",
    icon1:<FaFacebook />,
    icon2:<FaInstagram />,
    icon3:<CiTwitter />
  },
  {
    id:2,
    name:"Richard Lowe",
    discription:"Dr. Lowe had demonstrated an aptitude for providing complete.",
    image:"/images/team2.jpg",
    icon1:<FaFacebook />,
    icon2:<FaInstagram />,
    icon3:<CiTwitter />
  },
  {
    id:3,
    name:"Michele Loftin",
    discription:"Dr. Loftin is a competent, energetic and highly dedicated physician.",
    image:"/images/team3.jpg",
    icon1:<FaFacebook />,
    icon2:<FaInstagram />,
    icon3:<CiTwitter />
  }
]

  return (
    <div className={quicksand.className}>
      {/* القسم الأول: Hero + الإحصائيات + الصورة في الجانب */}
      <main className="container mx-auto min-h-[490px] px-4 py-10 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* الجانب الأول: العنوان، الوصف، الزر، والإحصائيات */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <h1 className="text-blue-950 font-semibold text-5xl sm:text-7xl leading-tight">
            We Help to <strong className="text-sky-500">Protect</strong> Yourself
          </h1>

          <p className="pt-5 text-gray-600">
            We offer a wide range of services including A full spectrum multi-specialty medical office covering Cardiology, Neurology Child and Adult Psychiatry.
          </p>

          <div className="pt-5">
            <button className="flex items-center gap-5 border bg-blue-950 text-white text-center py-4 px-6 rounded-full cursor-pointer hover:bg-blue-900 active:scale-90 transition-all">
              Learn more
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 text-center pt-8 sm:grid-cols-3 sm:gap-6 sm:text-left">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-4xl font-bold tracking-tight text-[#08a6a4] sm:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-2 text-sm font-normal text-[#4b5563] sm:text-base">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* الجانب الثاني: الصورة */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <Image
            src="/images/img1.png"
            alt="Medical care illustration"
            width={900}
            height={500}
            className="w-full max-w-md h-auto object-contain rounded-2xl"
          />
        </div>
      </main>

      {/* القسم التالي: حجز المواعيد */}
      <section className="container mx-auto px-4 pb-16">
      <div className="bg-white rounded-3xl hover:shadow-2xl  p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row justify-between gap-10">
        {/* الجانب الأيسر: العنوان، الوصف، والأيقونات */}
        <div className="w-full lg:w-5/12 flex flex-col justify-start pt-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#14234b] leading-snug">
            Book an Appointment{" "}
            <span className="text-[#08a6a4]">Online</span>, It&apos;s{" "}
            <span className="text-[#08a6a4]">Easy</span>.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed max-w-sm">
            Please fill out the form below and we will set an appointment time
            for you, or you can just call our HQ and set your time by a call.
          </p>

          {/* الأيقونات الثلاث في الأسفل */}
          <div className="mt-8 flex items-center gap-5 text-[#9ca3af]">
            {/* أيقونة 1: أوراق نباتية / استرخاء */}
            <svg
              className="w-9 h-9"
              viewBox="0 0 36 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="18" cy="18" r="14" />
              <path d="M8 22c4-2 8-2 12 0s6 2 8 0" strokeLinecap="round" />
              <path
                d="M14 14c0-3 3-5 6-5 0 3-2 6-6 6z"
                strokeLinejoin="round"
              />
            </svg>

            {/* أيقونة 2: نبض القلب داخل شكل سداسي */}
            <svg
              className="w-9 h-9"
              viewBox="0 0 36 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <polygon
                points="18,4 30,11 30,25 18,32 6,25 6,11"
                strokeLinejoin="round"
              />
              <polyline
                points="9,18 13,18 15.5,12 18.5,24 21,16 23,18 27,18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* أيقونة 3: قطرة / رعاية */}
            <svg
              className="w-9 h-9"
              viewBox="0 0 36 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="15" cy="18" r="11" />
              <circle cx="14" cy="17" r="5" />
              <path
                d="M27 11c2.5 3.5 4 6.2 4 8.5a4 4 0 0 1-8 0c0-2.3 1.5-5 4-8.5z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>

        {/* الجانب الأيمن: نموذج الحجز */}
        <form
          
          className="w-full lg:w-7/12 flex flex-col gap-6"
        >
          {/* الصف الأول: Full Name & Your phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="fullName"
                className="text-sm font-medium text-gray-600"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                className="w-full h-12 rounded-full bg-[#e3f4f4] px-5 text-gray-700 outline-none focus:ring-2 focus:ring-[#08a6a4]/40 transition"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="phone"
                className="text-sm font-medium text-gray-600"
              >
                Your phone
              </label>
              <input
                id="phone"
                type="tel"
                className="w-full h-12 rounded-full bg-[#e3f4f4] px-5 text-gray-700 outline-none focus:ring-2 focus:ring-[#08a6a4]/40 transition"
              />
            </div>
          </div>

          {/* الصف الثاني: Date & Sickness */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="date"
                className="text-sm font-medium text-gray-600"
              >
                Date
              </label>
              <input
                id="date"
                type="date"
                className="w-full h-12 rounded-full bg-[#e3f4f4] px-5 text-gray-600 outline-none focus:ring-2 focus:ring-[#08a6a4]/40 transition"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="sickness"
                className="text-sm font-medium text-gray-600"
              >
                Sickness
              </label>
              <input
                id="sickness"
                type="text"
                className="w-full h-12 rounded-full bg-[#e3f4f4] px-5 text-gray-700 outline-none focus:ring-2 focus:ring-[#08a6a4]/40 transition"
              />
            </div>
          </div>

          {/* الصف الثالث: Sickness explanation */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="explanation"
              className="text-sm font-medium text-gray-600"
            >
              Sickness explanation
            </label>
            <textarea
              id="explanation"
              rows={5}
              className="w-full rounded-3xl bg-[#e3f4f4] p-5 text-gray-700 outline-none focus:ring-2 focus:ring-[#08a6a4]/40 transition resize-y"
            />
          </div>

          {/* زر الإرسال */}
          <div className="pt-1">
            <button
              type="submit"
              className="bg-[#182952] hover:bg-[#101c3a] text-white text-sm font-medium px-8 py-3.5 rounded-full cursor-pointer active:scale-95 transition-all"
            >
              Send Request
            </button>
          </div>
        </form>
      </div>
    </section>
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* الجانب الأيسر: صورة الطبيب مع الخلفية الدائرية والزخرفة */}
        <div className="relative w-full lg:w-1/2 flex justify-center items-center">
          {/* دوائر زخرفية خفيفة في الأعلى يسار */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-4 left-4 w-44 h-44 rounded-full border border-amber-200/60"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-1 left-9 w-36 h-36 rounded-full border border-amber-200/50"
          />

          {/* الدائرة الزرقاء الفاتحة خلف الصورة */}
          <div className="relative w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full bg-[#e6f4f8] flex items-end justify-center overflow-hidden">
            <Image
              src="/images/img2.jpg"
              alt="Doctor examining a young patient"
              width={480}
              height={480}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* كرة متدرجة زرقاء صغيرة في الأسفل */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-3 left-1/2 -translate-x-6 w-14 h-14 rounded-full bg-gradient-to-br from-sky-200 to-blue-500/70"
          />
        </div>

        {/* الجانب الأيمن: العنوان، الوصف، الخدمات، والأزرار */}
        <div className="w-full lg:w-1/2 flex flex-col">
          {/* شارة Services مع أيقونة القلب والنبض */}
          <div className="flex items-center gap-2.5 text-[#08a6a4] font-semibold text-sm">
            <svg
              className="w-6 h-6 text-[#f59e0b]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path
                d="M12 20s-7-4.6-7-10.2A4.2 4.2 0 0 1 9.2 5.6c1.3 0 2.2.6 2.8 1.4.6-.8 1.5-1.4 2.8-1.4A4.2 4.2 0 0 1 19 9.8C19 15.4 12 20 12 20z"
                strokeLinejoin="round"
              />
              <polyline
                points="8,12 10.5,12 11.8,9.5 13.2,14.5 14.5,12 16,12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Services</span>
            <span className="h-[1.5px] w-12 bg-amber-300/80 inline-block" />
          </div>

          {/* العنوان الرئيسي */}
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-[#14234b] leading-tight">
            <span className="text-[#08a6a4]">Services</span> That
            <br />
            We Provide
          </h2>

          {/* النص الوصفي */}
          <p className="mt-4 text-sm sm:text-base text-gray-500 leading-relaxed max-w-lg">
            Comprehensive physical examination, also simply known as a
            &ldquo;physical&rdquo;, is a process in which the physician.
          </p>

          {/* شبكة الخدمات الأربع */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {services.map((service) => (
              <div key={service.title} className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-white shadow-[0_6px_20px_rgba(0,0,0,0.06)] flex items-center justify-center">
                  {service.icon}
                </div>
                <span className="text-sm sm:text-base font-medium text-[#14234b]">
                  {service.title}
                </span>
              </div>
            ))}
          </div>

          {/* الأزرار */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="bg-[#182952] hover:bg-[#101c3a] text-white text-sm font-medium px-7 py-3.5 rounded-full cursor-pointer active:scale-95 transition-all"
            >
              Book an Appointment
            </button>

            <button
              type="button"
              className="border border-gray-300 hover:border-[#182952] text-[#14234b] text-sm font-medium px-7 py-3.5 rounded-full cursor-pointer active:scale-95 transition-all"
            >
              More our services
            </button>
          </div>
        </div>
      </div>
      <div>
        <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* شارة Why Us? */}
        <div className="inline-flex items-center gap-2">
          <svg
            className="w-11 h-11 text-[#fca652] shrink-0"
            viewBox="0 0 44 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="4" cy="20" r="2.2" />
            <polyline
              points="6.2,20 14,20 16.5,14 19.5,26 22.5,18 24.5,20 29,20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 33s-11-6.8-11-15.2A6.2 6.2 0 0 1 16.2 11.5c2 0 3.6 1 4.8 2.4 1.2-1.4 2.8-2.4 4.8-2.4A6.2 6.2 0 0 1 32 17.8C32 26.2 21 33 21 33z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex flex-col">
            <span className="text-[#14b8b8] font-semibold text-base sm:text-lg leading-none mb-1.5">
              Why Us?
            </span>
            <span className="h-[2px] w-28 bg-[#fca652] rounded-full" />
          </div>
        </div>

        {/* العنوان الرئيسي */}
        <h2 className="mt-3 text-4xl sm:text-5xl font-bold text-[#14234b]">
          <span className="text-[#14b8b8]">Why</span> Xtra Clinic?
        </h2>

        {/* شبكة المزايا الأربع */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {features.map((item) => (
            <div key={item.title} className="flex flex-col items-start">
              {/* دائرة الأيقونة */}
              <div className="w-16 h-16 rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] flex items-center justify-center hover:bg-blue-950 hover:transition-all">
                {item.icon}
              </div>

              {/* عنوان الميزة */}
              <h3 className="mt-5 text-xl font-bold text-[#14234b]">
                {item.title}
              </h3>

              {/* وصف الميزة */}
              <p className="mt-2.5 text-sm sm:text-base text-gray-400 leading-relaxed max-w-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
      </div>
      <section className="flex justify-center flex-col h-[700px] items-center ">
        <div className="inline-flex items-center ">
          <svg
            className="w-[100px] h-[200px] text-[#fca652] shrink-0"
            viewBox="0 0 44 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="4" cy="20" r="2.2" />
            <polyline
              points="6.2,20 14,20 16.5,14 19.5,26 22.5,18 24.5,20 29,20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 33s-11-6.8-11-15.2A6.2 6.2 0 0 1 16.2 11.5c2 0 3.6 1 4.8 2.4 1.2-1.4 2.8-2.4 4.8-2.4A6.2 6.2 0 0 1 32 17.8C32 26.2 21 33 21 33z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex flex-col">
            <span className="text-[#14b8b8] font-semibold text-base sm:text-lg leading-none mb-1.5">
              Our Team
            </span>
            <span className="h-[2px] w-28 bg-[#fca652] rounded-full" />
          </div>
        </div>
        <div className="text-center text-4xl pb-7 font-bold">
          {/**text in middle */}
          <h1>Meet our awesome <strong className="text-sky-500">Experts</strong></h1>
        </div>
        <div>
          <p className="text-center text-lg text-gray-600 w-[300px] md:w-[500px]">Our ability to deliver outstanding results for our clients
            starts with our team of experts. </p>
        </div>
       <section className="w-full py-16">
      <div className="max-w-6xl mx-auto px-6">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {profiles.map((personal) => {
          const icons = [personal.icon1, personal.icon2, personal.icon3].filter(
            Boolean
          );

          return (
            <li
              key={personal.id}
              className="flex flex-col items-start bg-white p-6 rounded-2xl shadow-sm"
            >
              {/* الصورة الدائرية */}
              <Image
                src={personal.image}
                alt={personal.name || "Profile image"}
                width={300}
                height={300}
                className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover object-top mb-5"
              />

              {/* الاسم */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#14234b]">
                {personal.name}
              </h3>

              {/* الوصف */}
              <p className="mt-3 text-base sm:text-lg font-light text-gray-500 leading-relaxed pb-5">
                {personal.description ?? personal.discription}
              </p>

              {/* أيقونات التواصل */}
              <div className="mt-auto flex items-center gap-3 text-xl text-sky-500">
                {icons.map((icon, index) => (
                  <div
                    key={index}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-sky-500 hover:text-white transition-colors cursor-pointer"
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
      </div>
      </section>
      </section>
    </div>
  );
}