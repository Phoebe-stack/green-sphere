
import React, { useEffect, useState } from "react";
import {
  FaInstagram,
  FaTiktok,
  FaFacebookF,
  FaXTwitter,
  FaSnapchat,
  FaYoutube,
  FaLinkedinIn,
  FaTelegram,
  FaWhatsapp,
} from "react-icons/fa6";

const allCourses = [
  {
    number: "01",
    icon: "🩺",
    title: "General Nursing",
    category: "Nursing",
    description:
      "Develop the knowledge and clinical skills needed to provide safe, compassionate and professional nursing care.",
    topics: [
      "Fundamentals of nursing",
      "Patient assessment",
      "Nursing procedures",
    ],
    level: "Professional Nursing",
  },
  {
    number: "02",
    icon: "👶",
    title: "Midwifery",
    category: "Nursing",
    description:
      "Study pregnancy, childbirth, newborn care and the health needs of women throughout the reproductive journey.",
    topics: [
      "Antenatal care",
      "Labour and delivery",
      "Newborn care",
    ],
    level: "Maternal Health",
  },
  {
    number: "03",
    icon: "🏥",
    title: "Medical-Surgical Nursing",
    category: "Nursing",
    description:
      "Learn to care for patients with medical and surgical conditions through assessment, planning and intervention.",
    topics: [
      "Adult health nursing",
      "Disease management",
      "Postoperative care",
    ],
    level: "Clinical Nursing",
  },
  {
    number: "04",
    icon: "🧠",
    title: "Mental Health Nursing",
    category: "Nursing",
    description:
      "Understand mental health conditions and develop skills in therapeutic communication and psychiatric care.",
    topics: [
      "Psychiatric nursing",
      "Mental health assessment",
      "Therapeutic communication",
    ],
    level: "Specialized Nursing",
  },
  {
    number: "05",
    icon: "🌍",
    title: "Community Health Nursing",
    category: "Nursing",
    description:
      "Explore how nurses promote health, prevent disease and improve the wellbeing of communities.",
    topics: [
      "Health education",
      "Disease prevention",
      "Community assessment",
    ],
    level: "Public Health Nursing",
  },
  {
    number: "06",
    icon: "🧒",
    title: "Paediatric Nursing",
    category: "Nursing",
    description:
      "Learn how to provide nursing care for infants, children and adolescents at different stages of development.",
    topics: [
      "Child growth",
      "Paediatric assessment",
      "Childhood illnesses",
    ],
    level: "Specialized Nursing",
  },

  {
    number: "07",
    icon: "👨‍⚕️",
    title: "Medicine & Surgery",
    category: "Medicine",
    description:
      "Study the diagnosis, treatment and prevention of diseases affecting the human body.",
    topics: [
      "Clinical medicine",
      "Surgical principles",
      "Patient diagnosis",
    ],
    level: "Medical Programme",
  },
  {
    number: "08",
    icon: "💊",
    title: "Pharmacy",
    category: "Medicine",
    description:
      "Explore medicines, their therapeutic uses, safe administration and role in patient care.",
    topics: [
      "Pharmacology",
      "Pharmaceutical chemistry",
      "Medication safety",
    ],
    level: "Pharmaceutical Sciences",
  },
  {
    number: "09",
    icon: "🦷",
    title: "Dentistry",
    category: "Medicine",
    description:
      "Learn about oral health, dental diseases and the prevention and treatment of conditions affecting the teeth and mouth.",
    topics: [
      "Oral anatomy",
      "Dental pathology",
      "Preventive dentistry",
    ],
    level: "Dental Sciences",
  },
  {
    number: "10",
    icon: "👁️",
    title: "Optometry",
    category: "Medicine",
    description:
      "Study vision, eye health and the assessment and management of common visual problems.",
    topics: [
      "Visual assessment",
      "Ocular anatomy",
      "Vision care",
    ],
    level: "Eye Care",
  },

  {
    number: "11",
    icon: "🩻",
    title: "Radiography",
    category: "Allied Health",
    description:
      "Understand medical imaging techniques used to help investigate and diagnose diseases and injuries.",
    topics: [
      "Diagnostic imaging",
      "Radiation protection",
      "Imaging techniques",
    ],
    level: "Medical Imaging",
  },
  {
    number: "12",
    icon: "🦴",
    title: "Physiotherapy",
    category: "Allied Health",
    description:
      "Learn how movement, exercise and rehabilitation support recovery and improve physical function.",
    topics: [
      "Musculoskeletal care",
      "Rehabilitation",
      "Therapeutic exercise",
    ],
    level: "Rehabilitation",
  },
  {
    number: "13",
    icon: "🗣️",
    title: "Speech & Language Therapy",
    category: "Allied Health",
    description:
      "Explore the assessment and treatment of communication and swallowing difficulties.",
    topics: [
      "Speech development",
      "Communication disorders",
      "Swallowing assessment",
    ],
    level: "Therapeutic Sciences",
  },
  {
    number: "14",
    icon: "🧑‍🦽",
    title: "Occupational Therapy",
    category: "Allied Health",
    description:
      "Study how therapeutic activities help people improve independence and participate in everyday life.",
    topics: [
      "Functional assessment",
      "Daily living skills",
      "Rehabilitation practice",
    ],
    level: "Rehabilitation",
  },
  {
    number: "15",
    icon: "🥗",
    title: "Nutrition & Dietetics",
    category: "Allied Health",
    description:
      "Understand nutrition, dietary planning and the relationship between food and health.",
    topics: [
      "Human nutrition",
      "Diet planning",
      "Clinical nutrition",
    ],
    level: "Nutrition Sciences",
  },

  {
    number: "16",
    icon: "🔬",
    title: "Medical Laboratory Science",
    category: "Medical Sciences",
    description:
      "Learn laboratory methods used to examine clinical samples and support the diagnosis and monitoring of diseases.",
    topics: [
      "Clinical microbiology",
      "Haematology",
      "Clinical chemistry",
    ],
    level: "Laboratory Sciences",
  },
  {
    number: "17",
    icon: "🧬",
    title: "Biochemistry",
    category: "Medical Sciences",
    description:
      "Explore the chemical processes of living organisms and the molecular basis of health and disease.",
    topics: [
      "Biomolecules",
      "Metabolism",
      "Enzyme function",
    ],
    level: "Basic Medical Sciences",
  },
  {
    number: "18",
    icon: "🦠",
    title: "Microbiology",
    category: "Medical Sciences",
    description:
      "Study microorganisms, infectious diseases and the role of microbes in health and illness.",
    topics: [
      "Bacteriology",
      "Virology",
      "Medical mycology",
    ],
    level: "Basic Medical Sciences",
  },
  {
    number: "19",
    icon: "🫀",
    title: "Human Anatomy & Physiology",
    category: "Medical Sciences",
    description:
      "Understand the structure of the human body and how its organs and systems function together.",
    topics: [
      "Human body systems",
      "Organ structure",
      "Physiological functions",
    ],
    level: "Basic Medical Sciences",
  },
  {
    number: "20",
    icon: "🧪",
    title: "Pharmacology",
    category: "Medical Sciences",
    description:
      "Study how medicines interact with the body, their therapeutic effects and potential adverse reactions.",
    topics: [
      "Drug classifications",
      "Drug mechanisms",
      "Adverse effects",
    ],
    level: "Medical Sciences",
  },

  {
    number: "21",
    icon: "🌎",
    title: "Public Health",
    category: "Public Health",
    description:
      "Explore population health, disease prevention and strategies for improving community wellbeing.",
    topics: [
      "Epidemiology",
      "Health promotion",
      "Disease prevention",
    ],
    level: "Public Health",
  },
  {
    number: "22",
    icon: "📊",
    title: "Health Information Management",
    category: "Public Health",
    description:
      "Learn how health records and medical information are organised, managed and used in healthcare services.",
    topics: [
      "Medical records",
      "Health data",
      "Information systems",
    ],
    level: "Health Administration",
  },
];

const categories = [
  "All Courses",
  "Nursing",
  "Medicine",
  "Allied Health",
  "Medical Sciences",
  "Public Health",
];

const navigationLinks = [
  { name: "Home", link: "/", icon: "⌂" },
  { name: "Courses", link: "/courses", icon: "📚" },
  { name: "About Us", link: "/about", icon: "ℹ" },
  { name: "Why Green-Sphere", link: "/#features", icon: "✦" },
  { name: "Contact", link: "/contact", icon: "✉" },
];

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] =
    useState("All Courses");

  const [searchQuery, setSearchQuery] = useState("");

  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);

  const [isDark, setIsDark] = useState(() => {
    try {
      return (
        localStorage.getItem("green-sphere-theme") === "dark"
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "green-sphere-theme",
        isDark ? "dark" : "light"
      );
    } catch {
      // Theme still works if storage is unavailable
    }
  }, [isDark]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    setIsDark((previous) => !previous);
  };

  const filteredCourses = allCourses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All Courses" ||
      course.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.level.toLowerCase().includes(query) ||
      course.topics.some((topic) =>
        topic.toLowerCase().includes(query)
      );

    return matchesCategory && matchesSearch;
  });

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? "dark bg-[#0D1020] text-slate-100"
          : "bg-[#F7F8FF] text-[#17183C]"
      }`}
    >

      <header className="sticky top-0 z-50 border-b border-indigo-100/80 bg-white/95 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#11162A]/95">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-10">

     

           <a href="#home" className="flex items-center">
  <img
  src="/images/green-sphere1.png"
  alt="Green-Sphere Logo"
  className="h-12 w-auto object-contain"
/>
</a>

     
          <div className="hidden items-center gap-7 text-sm font-semibold text-gray-600 dark:text-slate-300 md:flex">
            <a
              href="/"
              className="transition hover:text-violet-700 dark:hover:text-blue-400"
            >
              Home
            </a>

            <a
              href="/courses"
              className="font-bold text-violet-700 dark:text-blue-400"
            >
              Courses
            </a>

            <a
              href="about"
              className="transition hover:text-violet-700 dark:hover:text-blue-400"
            >
              About Us
            </a>

            <a
              href="/#features"
              className="transition hover:text-violet-700 dark:hover:text-blue-400"
            >
              Why Green-Sphere
            </a>

            <a
              href="contact"
              className="transition hover:text-violet-700 dark:hover:text-blue-400"
            >
              Contact
            </a>
          </div>


          <div className="flex items-center gap-2">


            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-indigo-100 bg-[#17103E] shadow-md transition hover:bg-violet-800 md:hidden"
            >
              <span className="h-0.5 w-5 rounded-full bg-white" />
              <span className="h-0.5 w-5 rounded-full bg-white" />
              <span className="h-0.5 w-5 rounded-full bg-white" />
            </button>


            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-indigo-100 bg-white text-lg shadow-sm transition hover:bg-indigo-50 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
            >
              {isDark ? "☀️" : "🌙"}
            </button>


            <a
              href="/subscribe"
              className="hidden rounded-lg bg-[#39218A] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-700 sm:inline-flex"
            >
              Get Started →
            </a>
          </div>
        </nav>
      </header>


      <div
        className={`fixed inset-0 z-[100] md:hidden ${
          isMobileMenuOpen
            ? "pointer-events-auto"
            : "pointer-events-none"
        }`}
      >

        <div
          onClick={closeMobileMenu}
          className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${
            isMobileMenuOpen
              ? "opacity-100"
              : "opacity-0"
          }`}
        />


        <div
          className={`absolute left-0 top-0 flex h-full w-[80%] max-w-[320px] flex-col bg-[#111027] shadow-2xl transition-transform duration-500 ease-in-out ${
            isMobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
        >

          <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">
            <div>
               <a href="#home" className="flex items-center">
  <img
  src="/images/green-sphere1.png"
  alt="Green-Sphere Logo"
  className="h-12 w-auto object-contain"
/>
</a>
            </div>

            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20"
            >
              ×
            </button>
          </div>



          <nav className="flex flex-col gap-2 px-5 py-8">
            {navigationLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={closeMobileMenu}
                className={`flex items-center gap-4 rounded-xl px-4 py-4 text-sm font-semibold transition hover:bg-violet-700/30 hover:text-white ${
                  item.name === "Courses"
                    ? "bg-violet-700/20 text-white"
                    : "text-slate-200"
                }`}
              >
                <span className="text-xl text-blue-400">
                  {item.icon}
                </span>

                {item.name}
              </a>
            ))}
          </nav>


          <div className="mt-auto border-t border-white/10 p-6">
            <a
              href="/subscribe"
              onClick={closeMobileMenu}
              className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-700 to-blue-600 px-5 py-4 text-sm font-extrabold text-white shadow-lg transition hover:from-violet-800 hover:to-blue-700"
            >
              Get Started →
            </a>
          </div>
        </div>
      </div>


      <main className="mx-auto max-w-7xl px-5 py-16 lg:px-10">


        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[3px] text-violet-700 dark:text-blue-300">
            Medical & Health Sciences
          </span>

          <h1 className="mt-3 text-4xl font-black text-[#21145C] dark:text-white md:text-5xl">
            Explore Our Courses
          </h1>

          <p className="mt-4 text-base leading-8 text-gray-600 dark:text-slate-300">
            Discover nursing, medical and allied health
            programmes designed to help you build your
            knowledge and prepare for a future in healthcare.
          </p>
        </div>


        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              number: "22+",
              label: "Study Areas",
              icon: "📚",
            },
            {
              number: "6",
              label: "Nursing Fields",
              icon: "🩺",
            },
            {
              number: "5",
              label: "Course Categories",
              icon: "🎓",
            },
            {
              number: "1",
              label: "Learning Community",
              icon: "🌍",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-indigo-100 bg-white p-5 text-center shadow-sm dark:border-white/10 dark:bg-[#1A2239]"
            >
              <div className="text-2xl">{item.icon}</div>

              <p className="mt-2 text-2xl font-black text-violet-700 dark:text-blue-300">
                {item.number}
              </p>

              <p className="mt-1 text-xs font-semibold text-gray-500 dark:text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>


        <div className="mt-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">


            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm transition-all ${
                    selectedCategory === category
                      ? "bg-[#39218A] text-white shadow-md dark:bg-violet-600"
                      : "bg-white text-gray-600 hover:bg-indigo-50 dark:bg-[#1A2239] dark:text-slate-300 dark:hover:bg-white/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>


            <div className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                🔍
              </span>

              <input
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Search medical courses..."
                aria-label="Search medical courses"
                className="w-full rounded-xl border border-indigo-100 bg-white py-3 pl-11 pr-4 text-sm font-medium shadow-sm transition focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-200 dark:border-white/10 dark:bg-[#1A2239] dark:text-white dark:focus:ring-violet-900"
              />
            </div>
          </div>
        </div>


        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-gray-500 dark:text-slate-400">
            Showing{" "}
            <span className="text-violet-700 dark:text-blue-300">
              {filteredCourses.length}
            </span>{" "}
            {filteredCourses.length === 1
              ? "course"
              : "courses"}
          </p>

          {(searchQuery || selectedCategory !== "All Courses") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All Courses");
              }}
              className="text-xs font-bold text-violet-700 transition hover:text-blue-600 dark:text-blue-300"
            >
              Clear filters ×
            </button>
          )}
        </div>


        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <article
                key={course.number}
                className="group flex flex-col justify-between rounded-2xl border border-indigo-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl dark:border-white/10 dark:bg-[#1A2239] dark:hover:border-violet-400 dark:hover:bg-[#202A45]"
              >
                <div>

                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 text-3xl dark:from-violet-900/60 dark:to-blue-900/60">
                      {course.icon}
                    </div>

                    <span className="text-3xl font-black text-indigo-100 dark:text-slate-600">
                      {course.number}
                    </span>
                  </div>


                  <div className="mt-5">
                    <span className="rounded-md bg-violet-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:bg-violet-950 dark:text-blue-300">
                      {course.category}
                    </span>
                  </div>


                  <h2 className="mt-4 text-xl font-extrabold text-[#28166E] dark:text-white">
                    {course.title}
                  </h2>


                  <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-slate-300">
                    {course.description}
                  </p>


                  <div className="mt-5 border-t border-indigo-100 pt-5 dark:border-white/10">
                    <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-blue-300">
                      Key Subjects
                    </p>

                    <ul className="space-y-2">
                      {course.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-300"
                        >
                          <span className="text-blue-600 dark:text-blue-300">
                            ✓
                          </span>

                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>


                <a
                  href={`/courses/${slugify(course.title)}`}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition-all group-hover:gap-4 dark:text-blue-300"
                >
                  Explore course →
                </a>
              </article>
            ))
          ) : (

            <div className="col-span-full rounded-2xl border border-dashed border-indigo-200 bg-white p-12 text-center dark:border-white/10 dark:bg-[#1A2239]">
              <div className="text-4xl">🔎</div>

              <h2 className="mt-4 text-xl font-extrabold text-[#28166E] dark:text-white">
                No courses found
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-slate-400">
                Try another search term or select a different
                course category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Courses");
                }}
                className="mt-5 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-violet-800"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>


        <section className="mt-20">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-800 via-purple-700 to-blue-700 p-8 text-center text-white shadow-xl md:p-14">
            <div className="text-5xl">🎓</div>

            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-black md:text-4xl">
              Your Future in Healthcare Starts Here
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-indigo-100 md:text-base">
              Explore your interests, strengthen your medical
              knowledge and take the next step in your
              healthcare learning journey.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-sm font-extrabold text-violet-800 shadow-lg transition hover:bg-indigo-50"
            >
              Contact Green-Sphere →
            </a>
          </div>
        </section>
      </main>

<footer className="bg-[#17103E] px-5 py-14 text-white">
  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

    <div className="max-w-md">
      <a href="/" className="flex items-center">
        <img
          src="/images/green-sphere2.png"
          alt="Green-Sphere Logo"
          className="h-16 w-auto object-contain"
        />
      </a>

      <p className="mt-4 text-sm leading-7 text-indigo-200">
        Empowering nursing students through accessible knowledge,
        simplified learning and academic excellence.
      </p>
    </div>

    <div>
      <h3 className="text-lg font-bold">Quick Links</h3>

      <div className="mt-5 flex flex-col gap-3 text-sm text-indigo-200">
        <a href="/" className="transition hover:text-white">Home</a>
        <a href="/course" className="transition hover:text-white">Courses</a>
        <a href="/about" className="transition hover:text-white">About Us</a>
        <a href="/contact" className="transition hover:text-white">Contact Us</a>
      </div>
    </div>

    <div>
      <h3 className="text-lg font-bold">Our Mission</h3>

      <p className="mt-5 max-w-xs text-sm leading-7 text-indigo-200">
        Making nursing education clearer, more accessible and more
        effective for every student.
      </p>
    </div>

    <div>
      <h3 className="text-lg font-bold">Connect With Us</h3>

      <p className="mt-5 text-sm leading-7 text-indigo-200">
        Follow Green-Sphere on social media for learning resources,
        nursing updates and educational content.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">

        <a
          href="https://www.instagram.com/YOUR_USERNAME/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-500 hover:to-orange-400"
        >
          <FaInstagram />
        </a>

        <a
          href="https://www.tiktok.com/@YOUR_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          title="TikTok"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-black hover:text-white"
        >
          <FaTiktok />
        </a>

        <a
          href="https://www.facebook.com/YOUR_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          title="Facebook"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-blue-600"
        >
          <FaFacebookF />
        </a>

        <a
          href="https://x.com/YOUR_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X"
          title="X"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-black"
        >
          <FaXTwitter />
        </a>

        <a
          href="https://www.snapchat.com/add/YOUR_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Snapchat"
          title="Snapchat"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-yellow-400 hover:text-black"
        >
          <FaSnapchat />
        </a>

        <a
          href="https://www.youtube.com/@YOUR_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          title="YouTube"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-red-600"
        >
          <FaYoutube />
        </a>

        <a
          href="https://www.linkedin.com/company/YOUR_USERNAME/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-blue-700"
        >
          <FaLinkedinIn />
        </a>

        <a
          href="https://t.me/YOUR_USERNAME"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Telegram"
          title="Telegram"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-sky-500"
        >
          <FaTelegram />
        </a>


        <a
  href="https://wa.me/234XXXXXXXXXX"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="WhatsApp"
  title="WhatsApp"
  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:-translate-y-1 hover:bg-green-500"
>
  <FaWhatsapp />
</a>

      </div>
    </div>

  </div>

  <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-indigo-300">
    © {new Date().getFullYear()} Green-Sphere. All rights reserved.
  </div>
</footer>
    </div>
  );
}
