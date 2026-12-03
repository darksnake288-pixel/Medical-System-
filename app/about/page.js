import Image from "next/image";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";

export default function About() {
  const stats = [
    { value: "85+", label: "Expert Doctors" },
    { value: "150k", label: "Satisfy Customers" },
    { value: "18+", label: "Years of Experience" },
  ];

  const profiles = [
    {
      id: 1,
      name: "Elizabeth Folk",
      description: "Elizabeth Folk, M.D is a highly compassionate physician.",
      image: "/images/team1.jpg",
    },
    {
      id: 2,
      name: "Richard Lowe",
      description: "Dr. Lowe demonstrated an aptitude for providing complete care.",
      image: "/images/team2.jpg",
    },
    {
      id: 3,
      name: "Michele Loftin",
      description: "Dr. Loftin is a competent, energetic and dedicated physician.",
      image: "/images/team3.jpg",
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
          className="w-full h-56 sm:h-72 md:h-96 lg:h-[420px] object-cover"
        />
        <div className="absolute inset-0 flex items-center px-5 sm:px-10 md:px-16 lg:px-24">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-quicksand font-bold text-blue-900">
            About Us
          </h1>
        </div>
      </div>

      <section className="flex min-h-48 sm:min-h-56 md:min-h-64 flex-col justify-center items-center px-4 py-10 sm:py-12">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl pb-3 sm:pb-5 font-quicksand">
            About our <span className="text-sky-500">Xtra</span> Medical
          </h1>
          <p className="text-gray-700 text-base sm:text-lg">
            With over 18 years of experience
          </p>
        </div>
      </section>

      <section className="bg-blue-900 px-4 py-10 sm:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <Image
            src="/images/img-video.jpg"
            width={900}
            height={500}
            alt="Xtra Medical video"
            className="mx-auto w-full max-w-[900px] h-auto md:h-96 lg:h-[500px] object-cover rounded-lg"
          />

          <div className="py-8 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-bold">
              We are here For Your health
            </h2>
            <p className="mt-3 text-base sm:text-lg text-gray-300">
              Caring for the health needs of our community.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {stats.map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="flex h-32 w-full max-w-xs items-center justify-center rounded-2xl bg-white px-6 shadow-[0_12px_32px_rgba(15,23,42,0.08)] transition-colors hover:bg-green-300 sm:h-36">
                  <span className="text-4xl font-bold tracking-tight text-[#14234b] sm:text-5xl">
                    {item.value}
                  </span>
                </div>
                <span className="mt-4 text-center text-sm font-medium text-[#14b8b8] sm:text-base">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex flex-col">
            <span className="text-[#14b8b8] font-semibold text-base sm:text-lg leading-none mb-1.5">
              Our Team
            </span>
            <span className="h-[2px] w-28 bg-[#fca652] rounded-full" />
          </div>

          <div className="text-center pb-7">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Meet our awesome <span className="text-sky-500">Experts</span>
            </h2>
          </div>

          <p className="mx-auto max-w-lg text-center text-base sm:text-lg text-gray-600">
            Our ability to deliver outstanding results for our clients starts
            with our team of experts.
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {profiles.map((profile) => (
              <li
                key={profile.id}
                className="flex flex-col items-start bg-white p-6 rounded-2xl shadow-sm"
              >
                <Image
                  src={profile.image}
                  alt={profile.name}
                  width={300}
                  height={300}
                  className="w-40 h-40 sm:w-48 sm:h-48 rounded-full object-cover object-top mb-5"
                />
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#14234b]">
                  {profile.name}
                </h3>
                <p className="mt-3 pb-5 text-base sm:text-lg font-light text-gray-500 leading-relaxed">
                  {profile.description}
                </p>
                <div className="mt-auto flex items-center gap-3 text-xl text-sky-500">
                  {[
                    { name: "Facebook", icon: <FaFacebook /> },
                    { name: "Instagram", icon: <FaInstagram /> },
                    { name: "Twitter", icon: <CiTwitter /> },
                  ].map((social) => (
                    <div
                      key={social.name}
                      className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-sky-500 hover:text-white transition-colors cursor-pointer"
                    >
                      {social.icon}
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
