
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

const slides = [
  {
    eyebrow: "YOUR JOURNEY. YOUR FUTURE.",
    title: "Become the nurse\nwho makes a difference.",
    description:
      "Build your nursing knowledge, master difficult concepts, and prepare confidently for your professional examinations.",
    button: "Explore Courses",
    image: "/images/nurse.jpg",
  },
  {
    eyebrow: "LEARN WITHOUT LIMITS",
    title: "Understand more.\nMemorise less.",
    description:
      "Break down complex nursing topics into simple, understandable notes designed to make learning easier.",
    button: "Explore Study Notes",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2000&q=85",
  },
  {
    eyebrow: "PREPARE WITH CONFIDENCE",
    title: "Your next exam.\nYour next success.",
    description:
      "Strengthen your clinical knowledge, practise important concepts, and take control of your academic journey.",
    button: "Get Started",
    link: "/subscribe",
    buttonClassName: "get-started-btn",
    image: "/images/nurse1.jpg",
  },
];

const courses = [
  {
    number: "01",
    icon: "🫀",
    title: "Anatomy & Physiology",
    description:
      "Explore the structure and functions of the human body, including body systems, organs, tissues and their interactions.",
    topics: ["Body systems", "Human organs", "Physiological functions"],
    link: "course",
  },
  {
    number: "02",
    icon: "💊",
    title: "Pharmacology",
    description:
      "Understand medications, their actions, therapeutic uses, side effects and the principles of safe drug administration.",
    topics: ["Drug classifications", "Drug actions", "Medication safety"],
    link: "course",
  },
  {
    number: "03",
    icon: "🏥",
    title: "Medical-Surgical Nursing",
    description:
      "Learn how to care for patients experiencing medical and surgical conditions through assessment, intervention and evaluation.",
    topics: ["Patient assessment", "Disease management", "Postoperative care"],
    link: "course",
  },
  {
    number: "04",
    icon: "👶",
    title: "Maternal & Child Health",
    description:
      "Study maternal care, pregnancy, childbirth, newborn health and the growth and development of children.",
    topics: ["Antenatal care", "Labour and delivery", "Child development"],
    link: "course",
  },
  {
    number: "05",
    icon: "🧠",
    title: "Mental Health Nursing",
    description:
      "Understand mental health conditions, therapeutic communication, psychological support and psychiatric nursing care.",
    topics: ["Mental disorders", "Patient communication", "Psychiatric care"],
    link: "course",
  },
  {
    number: "06",
    icon: "🌍",
    title: "Community Health Nursing",
    description:
      "Discover how nurses promote health, prevent diseases and improve the wellbeing of individuals and communities.",
    topics: ["Health promotion", "Disease prevention", "Epidemiology"],
    link: "course",
  },
];

const features = [
  {
    icon: "📖",
    title: "Simplified Study Notes",
    text: "Understand difficult nursing concepts through organised, easy-to-follow explanations.",
  },
  {
    icon: "🎯",
    title: "Exam Preparation",
    text: "Strengthen your knowledge and practise important concepts before your examinations.",
  },
  {
    icon: "🧬",
    title: "Clinical Knowledge",
    text: "Develop a stronger understanding of nursing principles and patient care.",
  },
  {
    icon: "💡",
    title: "Learn at Your Pace",
    text: "Revisit topics, improve your understanding and study whenever you are ready.",
  },
];

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("green-sphere-theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);

    document.documentElement.style.colorScheme = isDark
      ? "dark"
      : "light";

    try {
      localStorage.setItem(
        "green-sphere-theme",
        isDark ? "dark" : "light"
      );
    } catch (error) {
      console.warn("Could not save theme preference:", error);
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((previousMode) => !previousMode);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[activeSlide];

  return (
    <div className="min-h-screen">
      <div className="min-h-screen bg-[#F7F8FF] text-[#17183C] transition-colors duration-300 dark:bg-[#0D1020] dark:text-slate-100">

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
              <a href="#home" className="transition hover:text-violet-700">Home</a>
              <a href="course" className="transition hover:text-violet-700">Courses</a>
              <a href="about" className="transition hover:text-violet-700">About Us</a>
              <a href="#features" className="transition hover:text-violet-700">Why Green-Sphere</a>
              <a href="contact" className="transition hover:text-violet-700">Contact</a>
            </div>

            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMobileMenuOpen}
                className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-indigo-100 bg-[#17103E] shadow-md transition hover:bg-violet-900 md:hidden"
              >
                <span className="h-0.5 w-5 rounded-full bg-white" />
                <span className="h-0.5 w-5 rounded-full bg-white" />
                <span className="h-0.5 w-5 rounded-full bg-white" />
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                aria-pressed={isDark}
                title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-indigo-100 bg-white text-lg shadow-sm transition-all duration-300 hover:scale-110 hover:bg-indigo-50 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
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
            onClick={() => setIsMobileMenuOpen(false)}
            className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${
              isMobileMenuOpen ? "opacity-100" : "opacity-0"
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
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-red-500"
              >
                ×
              </button>
            </div>
            

            <nav className="flex flex-col gap-2 px-5 py-8">
              {[
                { name: "Home", link: "#home", icon: "⌂" },
                { name: "Courses", link: "course", icon: "📚" },
                { name: "About Us", link: "about", icon: "ℹ" },
                { name: "Why Green-Sphere", link: "#features", icon: "✦" },
                { name: "Contact", link: "/contact", icon: "✉" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-4 rounded-xl px-4 py-4 text-sm font-semibold text-slate-200 transition hover:bg-violet-700/30 hover:text-white"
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
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-700 to-blue-600 px-5 py-4 text-sm font-extrabold text-white shadow-lg transition hover:scale-[1.02]"
              >
                Get Started →
              </a>

              <p className="mt-5 text-center text-xs text-slate-500">
                Learn. Grow. Make a Difference.
              </p>
            </div>
          </div>
        </div>

        <main>

          <section id="home" className="relative w-full">
            <div className="relative isolate flex min-h-[620px] w-full items-center overflow-hidden bg-[#21145C] text-white md:min-h-[690px]">

              {slides.map((item, index) => (
                <div
                  key={item.eyebrow}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    activeSlide === index
                      ? "opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title.replace("\n", " ")}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}

              <div className="absolute inset-0 bg-gradient-to-r from-[#160D43]/95 via-[#24145F]/85 to-[#142D67]/35" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#100C31]/55 via-transparent to-[#100C31]/10" />

              <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-24 md:px-12 lg:px-16">
                <div className="max-w-3xl">

                  <span className="mb-6 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[2px] text-blue-50 backdrop-blur-md">
                    {slide.eyebrow}
                  </span>

                  <h2
                    key={slide.title}
                    className="whitespace-pre-line text-5xl font-black leading-[1.08] tracking-tight drop-shadow-lg sm:text-6xl lg:text-7xl"
                  >
                    {slide.title}
                  </h2>

                  <p className="mt-7 max-w-xl text-base leading-8 text-blue-50/95 md:text-lg">
                    {slide.description}
                  </p>

                  <div className="mt-9 flex flex-wrap gap-4">
                    <a
                      href={slide.link || "course"}
                      className={`rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#342078] shadow-xl transition hover:-translate-y-1 hover:bg-blue-50 ${slide.buttonClassName || ""}`}
                    >
                      {slide.button} →
                    </a>

                    <a
                      href="about"
                      className="rounded-xl border border-white/60 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/15"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-7 left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12 lg:px-16">

                <div className="flex items-center gap-3">
                  {slides.map((item, index) => (
                    <button
                      key={item.eyebrow}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Show slide ${index + 1}`}
                      aria-current={activeSlide === index ? "true" : undefined}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeSlide === index
                          ? "w-10 bg-white"
                          : "w-2.5 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}

                  <span className="ml-2 text-xs font-semibold tracking-widest text-white/80">
                    0{activeSlide + 1} / 0{slides.length}
                  </span>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/10 text-xl transition hover:bg-white hover:text-violet-900"
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/10 text-xl transition hover:bg-white hover:text-violet-900"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="mx-auto max-w-7xl px-5 py-24 lg:px-10">
            <div className="mx-auto max-w-3xl text-center">

              <span className="text-xs font-extrabold uppercase tracking-[3px] text-violet-700 dark:text-blue-300">
                Welcome to Green-Sphere
              </span>

              <h2 className="mt-4 text-3xl font-black leading-tight text-[#21145C] dark:text-white md:text-5xl">
                Empowering the next generation of nurses.
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600 dark:text-slate-300">
                Nursing education can be challenging. Green-Sphere provides a
                supportive learning environment where nursing students can
                understand complex topics, access simplified study notes and
                prepare effectively for their examinations.
              </p>
            </div>
          </section>

          <section id="courses" className="bg-white px-5 py-24 transition-colors duration-300 dark:bg-[#12182B] lg:px-10">
            <div className="mx-auto max-w-7xl">

              <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600 dark:text-blue-300">
                    Knowledge Centre
                  </span>

                  <h2 className="mt-3 text-3xl font-black text-[#21145C] dark:text-white md:text-4xl">
                    Explore Nursing Courses
                  </h2>

                  <p className="mt-3 max-w-xl leading-7 text-gray-500 dark:text-slate-400">
                    Discover important nursing subjects explained in a simple,
                    structured and student-friendly way.
                  </p>
                </div>

                <span className="font-bold text-violet-700 dark:text-blue-300">
                  06 Core Courses Available
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                  <a
                    key={course.number}
                    href={course.link}
                    className="block"
                  >
                  <article
                    key={course.number}
                    className="group rounded-2xl border border-indigo-100 bg-[#FAFAFF] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-300 hover:bg-white hover:shadow-xl dark:border-white/10 dark:bg-[#1A2239] dark:hover:border-violet-400 dark:hover:bg-[#202A45]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 text-3xl dark:from-violet-900/60 dark:to-blue-900/60">
                        {course.icon}
                      </div>

                      <span className="text-3xl font-black text-indigo-100 dark:text-slate-600">
                        {course.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-extrabold text-[#28166E] dark:text-white">
                      {course.title}
                    </h3>

                    <p className="mt-3 min-h-24 text-sm leading-7 text-gray-600 dark:text-slate-300">
                      {course.description}
                    </p>

                    <div className="mt-5 border-t border-indigo-100 pt-5 dark:border-white/10">
                      <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-blue-300">
                        Key Topics
                      </p>

                      <ul className="space-y-2">
                        {course.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-300"
                          >
                            <span className="text-blue-600 dark:text-blue-300">✓</span>
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="course"
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition group-hover:gap-4 dark:text-blue-300"
                    >
                      Explore more courses →
                    </a>
                  </article>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section id="features" className="bg-[#F7F8FF] px-5 py-24 transition-colors duration-300 dark:bg-[#0D1020] lg:px-10">
            <div className="mx-auto max-w-7xl">

              <div className="mx-auto mb-14 max-w-2xl text-center">
                <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600 dark:text-blue-300">
                  The Green-Sphere Advantage
                </span>

                <h2 className="mt-4 text-3xl font-black text-[#21145C] dark:text-white md:text-4xl">
                  Learning designed around your success.
                </h2>

                <p className="mt-4 leading-7 text-gray-500 dark:text-slate-400">
                  Everything you need to make your nursing education more
                  organised, understandable and effective.
                </p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-2xl bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-[#1A2239]"
                  >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-3xl dark:bg-indigo-950">
                      {feature.icon}
                    </div>

                    <h3 className="text-lg font-extrabold text-[#28166E] dark:text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-slate-300">
                      {feature.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#F7F8FF] px-5 pb-24 transition-colors duration-300 dark:bg-[#0D1020] lg:px-10">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl px-7 py-16 text-center text-white md:px-16">

              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/images/nurse6.jpg')" }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#28136C]/60 via-[#4432A0]/60 to-[#176FC0]/60"></div>
              </div>

              <div className="relative z-10">
                <span className="text-sm font-bold uppercase tracking-[3px] text-blue-200">
                  Your future starts here
                </span>

                <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black md:text-5xl">
                  Great nurses never stop learning.
                </h2>

                <p className="mx-auto mt-5 max-w-xl leading-8 text-blue-100">
                  Take the next step towards academic excellence. Explore nursing
                  topics, strengthen your understanding and prepare for success.
                </p>

                <a
                  href="course"
                  className="mt-9 inline-block rounded-xl bg-white px-9 py-4 font-extrabold text-[#311A7C] shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Begin Your Learning Journey →
                </a>
              </div>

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
    </div>
  );
}
