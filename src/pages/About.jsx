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

const CONTACT_EMAIL = "your-email@example.com";
const CONTACT_PHONE = "+234 800 000 0000";

const socialLinks = [
  { name: "Instagram", icon: "◎", url: "https://www.instagram.com/yourusername/", color: "hover:bg-pink-500" },
  { name: "Facebook", icon: "f", url: "https://www.facebook.com/yourusername", color: "hover:bg-blue-600" },
  { name: "TikTok", icon: "♪", url: "https://www.tiktok.com/@yourusername", color: "hover:bg-black" },
  { name: "X (Twitter)", icon: "𝕏", url: "https://x.com/yourusername", color: "hover:bg-gray-800" },
  { name: "LinkedIn", icon: "in", url: "https://www.linkedin.com/company/yourusername/", color: "hover:bg-blue-700" },
  { name: "YouTube", icon: "▶", url: "https://www.youtube.com/@yourusername", color: "hover:bg-red-600" },
  { name: "WhatsApp", icon: "☏", url: "https://wa.me/2348000000000", color: "hover:bg-green-600" },
  { name: "Telegram", icon: "➤", url: "https://t.me/yourusername", color: "hover:bg-sky-500" },
  { name: "Pinterest", icon: "P", url: "https://www.pinterest.com/yourusername/", color: "hover:bg-red-700" },
  { name: "Snapchat", icon: "👻", url: "https://www.snapchat.com/add/yourusername", color: "hover:bg-yellow-400" },
];

const benefits = [
  {
    icon: "📚",
    title: "Learn at Your Own Pace",
    description:
      "Study whenever and wherever it works for you. Take control of your learning schedule and revisit important topics whenever you need to.",
  },
  {
    icon: "🧠",
    title: "Understand, Don't Just Memorize",
    description:
      "Build a deeper understanding of medical and nursing concepts. Develop the knowledge and critical thinking skills needed to approach examination questions confidently.",
  },
  {
    icon: "🎯",
    title: "Prepare for Every Examination",
    description:
      "Prepare for your internal school examinations and work towards international professional examinations with focused, organized study.",
  },
  {
    icon: "⏰",
    title: "Make Your Study Time Count",
    description:
      "Spend less time wondering what to study next and more time focusing on the subjects and concepts that matter.",
  },
  {
    icon: "🌍",
    title: "Learn Beyond the Classroom",
    description:
      "Access learning opportunities that support your academic journey, whether you are studying nursing or another healthcare-related discipline.",
  },
  {
    icon: "🚀",
    title: "Grow Into a Better Professional",
    description:
      "Build the knowledge, confidence and professional foundation that will support you throughout your healthcare career.",
  },
];

const examTypes = [
  {
    icon: "🏫",
    title: "Internal School Examinations",
    description:
      "Whether you are preparing for a class test, continuous assessment, semester examination or final professional qualifying examination, Green-Sphere can support your revision.",
    points: [
      "Revise important nursing and medical concepts.",
      "Strengthen your understanding of difficult topics.",
      "Prepare for tests, practical assessments and final exams.",
      "Build consistent and effective study habits.",
    ],
    color: "from-violet-700 to-purple-600",
  },
  {
    icon: "🌎",
    title: "International Professional Examinations",
    description:
      "Planning to take your healthcare career beyond your home country? Build your knowledge and prepare for the examination requirements relevant to your professional goals.",
    points: [
      "NCLEX-RN and NCLEX-PN preparation.",
      "UK NMC CBT preparation.",
      "DHA, DOH and other relevant licensing examinations.",
      "Other international healthcare examination pathways.",
    ],
    color: "from-blue-700 to-indigo-600",
  },
];

const faqs = [
  {
    question: "What exactly is Green-Sphere?",
    answer:
      "Green-Sphere is a nursing and healthcare learning platform designed to support students and aspiring healthcare professionals in their academic and professional examination preparation. Our goal is to make studying more organized, accessible and effective.",
  },
  {
    question: "Who can use Green-Sphere?",
    answer:
      "Green-Sphere is designed primarily for nursing students, but other healthcare and medical students can also benefit from relevant learning resources. Whether you are studying nursing, midwifery or another medical-related discipline, you can explore the resources relevant to your studies.",
  },
  {
    question: "Can Green-Sphere help me prepare for my school examinations?",
    answer:
      "Absolutely! Green-Sphere is designed to support your preparation for internal examinations, including class tests, continuous assessments, semester examinations and other academic assessments. You can use the available learning resources to reinforce what you learn in class.",
  },
  {
    question: "Can I use Green-Sphere to prepare for international examinations like NCLEX and NMC CBT?",
    answer:
      "Yes, Green-Sphere aims to support students preparing for international professional examinations such as NCLEX and the UK NMC CBT. The resources available for each examination may vary, so always check the relevant examination requirements and use official exam materials alongside your studies.",
  },
  {
    question: "Do I need to be a registered nurse to use Green-Sphere?",
    answer:
      "No. Nursing students, student midwives and other eligible healthcare learners can use relevant learning resources. You do not need to be a registered nurse to start improving your knowledge and preparing for your examinations.",
  },
  {
    question: "Will Green-Sphere help me understand difficult nursing topics?",
    answer:
      "That is one of the goals of Green-Sphere. Our learning approach is intended to help students strengthen their understanding of important healthcare concepts, revisit challenging topics and become more confident in their studies.",
  },
  {
    question: "Can I study with Green-Sphere at my own convenience?",
    answer:
      "Green-Sphere is designed to support flexible learning. You can organize your study time around your school schedule, clinical activities and other responsibilities, depending on the availability and access requirements of the platform.",
  },
  {
    question: "Is Green-Sphere free or do I need a subscription?",
    answer:
      "Some learning opportunities may be available without a paid subscription, while access to additional resources or premium features may require a subscription. Check the subscription page for the latest available plans and pricing.",
  },
  {
    question: "Will Green-Sphere guarantee that I pass my examinations?",
    answer:
      "No learning platform can honestly guarantee examination success. However, consistent studying, understanding key concepts, practicing relevant questions and using reliable learning materials can help you prepare more effectively. Your effort and commitment remain essential.",
  },
  {
    question: "How do I get started with Green-Sphere?",
    answer:
      "Getting started is simple. Explore the available learning resources, choose the study materials relevant to your academic or professional goals and follow the subscription instructions where applicable. You can also contact our team if you need assistance.",
  },
];

export default function About() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("green-sphere-theme") === "dark";
    } catch {
      return false;
    }
  });

  const [openFaq, setOpenFaq] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";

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
    setIsDark((previous) => !previous);
  };

  const toggleFaq = (index) => {
    setOpenFaq((previous) => previous === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FF] text-[#17183C] transition-colors duration-300 dark:bg-[#0D1020] dark:text-slate-100">

      {/* NAVIGATION */}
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
            <a href="/#home" className="transition hover:text-violet-700">Home</a>
            <a href="/course" className="transition hover:text-violet-700">Courses</a>
            <a href="/about" className="font-bold text-violet-700 dark:text-violet-400">About Us</a>
            <a href="/#features" className="transition hover:text-violet-700">Why Green-Sphere</a>
            <a href="/contact" className="transition hover:text-violet-700">Contact</a>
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
          isMobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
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
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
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
              { name: "Home", link: "/#home", icon: "⌂" },
              { name: "Courses", link: "/course", icon: "📚" },
              { name: "About Us", link: "/about", icon: "ℹ" },
              { name: "Why Green-Sphere", link: "/#features", icon: "✦" },
              { name: "Contact", link: "/contact", icon: "✉" },
            ].map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-4 rounded-xl px-4 py-4 text-sm font-semibold text-slate-200 transition hover:bg-violet-700/30 hover:text-white"
              >
                <span className="text-xl text-blue-400">{item.icon}</span>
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

      
<section className="relative isolate overflow-hidden bg-gradient-to-br from-violet-800 via-purple-700 to-blue-700 px-5 py-24 text-center text-white md:py-32">

 
<div
  className="absolute inset-0 -z-20 bg-cover bg-center"
  style={{
    backgroundImage: "url('/images/nurse2.jpg')",
  }}
/>


  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-950/90 via-purple-900/80 to-blue-950/75" />

  <div className="absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

  <div className="absolute -bottom-20 -right-20 -z-10 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

  <div className="relative mx-auto max-w-4xl">

    <span className="mb-5 inline-block rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur-sm">
      More Than Just Studying
    </span>

    <h1 className="mb-6 text-3xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
      Your Journey to Medical
      <span className="block text-blue-200">
        Excellence Starts Here
      </span>
    </h1>

    <p className="mx-auto max-w-2xl text-sm leading-8 text-purple-100 md:text-base">
      Whether you're a nursing student preparing for your next
      examination or a healthcare professional working towards
      international certification, Green-Sphere is here to support
      your journey.
    </p>

    <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

      <a
        href="/subscribe"
        className="rounded-xl bg-white px-8 py-4 text-sm font-extrabold text-violet-800 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
      >
        Start Learning Today →
      </a>

      <a
        href="/course"
        className="rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
      >
        Discover Green-Sphere
      </a>

    </div>
  </div>
</section>


      <section className="px-5 py-20 transition-colors duration-300 dark:bg-[#0D1020] md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="text-xs font-extrabold uppercase tracking-[2px] text-violet-700 dark:text-violet-400">
              About Green-Sphere
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-[#17183C] dark:text-white md:text-4xl">
              Making Healthcare Education
              <span className="block text-violet-700 dark:text-violet-400">
                Easier, Smarter and Better
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 dark:text-slate-400">
              We understand that studying nursing and other medical
              disciplines is not always easy. Between lectures, clinical
              postings, assignments, practical assessments and examinations,
              finding the right resources and maintaining a consistent
              study routine can be challenging.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-600 dark:text-slate-400">
              That's why Green-Sphere is built around one important goal:
              helping healthcare students learn better, prepare smarter
              and develop the knowledge they need for their academic
              and professional journeys.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-600 dark:text-slate-400">
              We believe that every student deserves access to meaningful
              learning opportunities that make difficult concepts easier
              to approach and examination preparation more organized.
            </p>

            <a
              href="/subscribe"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1"
            >
              Join Green-Sphere →
            </a>
          </div>

          
<div className="relative">

  <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-violet-300/30 to-blue-300/30 blur-2xl" />

  <div className="relative min-h-[420px] overflow-hidden rounded-3xl shadow-xl sm:min-h-[480px]">

    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/nurse3.jpg')",
      }}
    />

    <div className="absolute inset-0 bg-gradient-to-br from-violet-950/85 via-purple-900/75 to-blue-950/70" />


    <div className="relative z-10 flex min-h-[420px] flex-col justify-center p-8 text-white sm:min-h-[480px] sm:p-12">

      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-4xl backdrop-blur-sm">
        🎓
      </div>

      <h3 className="max-w-lg text-2xl font-extrabold leading-tight md:text-3xl">
        Your Dreams Deserve the Right Preparation.
      </h3>

      <p className="mt-5 max-w-lg text-sm leading-8 text-purple-100">
        Every lecture you attend, every concept you understand
        and every question you practice brings you closer to
        becoming the healthcare professional you aspire to be.
      </p>

      <div className="mt-8 max-w-lg border-t border-white/20 pt-7">
        <p className="text-sm font-bold tracking-wider text-blue-200">
          GREEN-SPHERE
        </p>

        <p className="mt-1 text-xs text-purple-100">
          Supporting your journey towards excellence.
        </p>
      </div>

    </div>
  </div>
</div>


        </div>
      </section>

      <section id="why-us" className="bg-white px-5 py-20 transition-colors duration-300 dark:bg-[#11162A] md:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-violet-100 px-5 py-2 text-xs font-extrabold uppercase tracking-[2px] text-violet-800 dark:bg-violet-900/30 dark:text-violet-300">
              Why Green-Sphere?
            </span>

            <h2 className="mt-5 text-2xl font-extrabold text-[#17183C] dark:text-white md:text-4xl">
              Why Should You Choose
              <span className="block text-violet-700 dark:text-violet-400">
                Green-Sphere?
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 dark:text-slate-400">
              Your education deserves more than last-minute preparation.
              Discover how Green-Sphere can help you approach learning
              with greater focus and confidence.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-indigo-100 bg-[#F8F7FF] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl dark:border-white/10 dark:bg-[#151B31] dark:hover:border-violet-500/50"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-3xl transition duration-300 group-hover:scale-110 dark:bg-violet-900/40">
                  {benefit.icon}
                </div>

                <h3 className="text-lg font-extrabold text-[#17183C] dark:text-white">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-slate-400">
                  {benefit.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      <section className="px-5 py-20 transition-colors duration-300 dark:bg-[#0D1020] md:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[2px] text-violet-700 dark:text-violet-400">
              Prepare for Success
            </span>

            <h2 className="mt-4 text-2xl font-extrabold text-[#17183C] dark:text-white md:text-4xl">
              One Learning Platform.
              <span className="block text-violet-700 dark:text-violet-400">
                Different Examination Goals.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-slate-400">
              Whether your next examination is happening in your school
              or takes you closer to an international healthcare career,
              make your preparation count.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {examTypes.map((exam, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-sm transition hover:shadow-xl dark:border-white/10 dark:bg-[#151B31]"
              >
                <div className={`bg-gradient-to-r ${exam.color} p-8 text-white`}>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                    {exam.icon}
                  </div>

                  <h3 className="text-xl font-extrabold md:text-2xl">
                    {exam.title}
                  </h3>
                </div>

                <div className="p-8">
                  <p className="text-sm leading-7 text-gray-600 dark:text-slate-400">
                    {exam.description}
                  </p>

                  <div className="mt-6 space-y-4">
                    {exam.points.map((point, pointIndex) => (
                      <div key={pointIndex} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
                          ✓
                        </span>

                        <p className="text-sm leading-6 text-gray-700 dark:text-slate-300">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>

                  <a
                    href="/subscribe"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-violet-700 transition hover:gap-4 dark:text-violet-400"
                  >
                    Start Your Preparation →
                  </a>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      <section className="bg-[#F0EEFF] px-5 py-20 dark:bg-[#11162A] md:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[2px] text-violet-700 dark:text-violet-400">
              Your Learning Journey
            </span>

            <h2 className="mt-4 text-2xl font-extrabold text-[#17183C] dark:text-white md:text-4xl">
              Getting Started Is Easy
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-slate-400">
              Take the first step towards a more organized and focused
              approach to your studies.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {[
              {
                number: "01",
                icon: "👤",
                title: "Join Green-Sphere",
                description: "Explore the platform and choose the learning resources and subscription option that match your needs.",
              },
              {
                number: "02",
                icon: "📖",
                title: "Start Learning",
                description: "Explore available study materials and focus on the subjects and examination topics relevant to your goals.",
              },
              {
                number: "03",
                icon: "🏆",
                title: "Keep Improving",
                description: "Stay consistent, strengthen your understanding and continue developing your knowledge and professional confidence.",
              },
            ].map((step, index) => (
              <div key={index} className="relative rounded-2xl border border-indigo-100 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#151B31]">

                <span className="absolute right-6 top-5 text-4xl font-extrabold text-violet-100 dark:text-white/5">
                  {step.number}
                </span>

                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl dark:bg-violet-900/40">
                  {step.icon}
                </div>

                <h3 className="text-lg font-extrabold text-[#17183C] dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      
<section className="px-5 py-20 dark:bg-[#0D1020] md:py-24">

  <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl shadow-xl">

    {/* Full background image */}
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/nurse4.jpg')",
      }}
    />

    <div className="absolute inset-0 bg-gradient-to-br from-violet-900/35 via-purple-900/25 to-blue-900/35" />

    <div className="relative z-10 p-8 text-center text-white md:p-14">

      <span className="text-5xl">🩺</span>

      <h2 className="mx-auto mt-6 max-w-3xl text-2xl font-extrabold leading-tight md:text-4xl">
        Don't Just Study to Pass.
        <span className="block text-blue-200">
          Study to Become Exceptional.
        </span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white">
        The healthcare profession demands knowledge, dedication
        and continuous learning. Start building the habits that
        will help you become a knowledgeable, confident and
        compassionate healthcare professional.
      </p>

      <a
        href="/subscribe"
        className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-9 py-4 text-sm font-extrabold text-violet-800 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
      >
        Become Part of Green-Sphere →
      </a>

    </div>
  </div>
</section>


      <section id="faq" className="bg-white px-5 py-20 dark:bg-[#11162A] md:py-24">

        <div className="mx-auto max-w-4xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">

            <span className="inline-block rounded-full bg-violet-100 px-5 py-2 text-xs font-extrabold uppercase tracking-[2px] text-violet-800 dark:bg-violet-900/30 dark:text-violet-300">
              Got Questions?
            </span>

            <h2 className="mt-5 text-2xl font-extrabold text-[#17183C] dark:text-white md:text-4xl">
              Frequently Asked
              <span className="block text-violet-700 dark:text-violet-400">
                Questions
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-slate-400">
              We understand that you may have questions before joining
              Green-Sphere. Here are answers to some of the things
              students frequently want to know.
            </p>
          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  openFaq === index
                    ? "border-violet-300 bg-violet-50 shadow-md dark:border-violet-500/40 dark:bg-[#151B31]"
                    : "border-indigo-100 bg-[#F8F7FF] dark:border-white/10 dark:bg-[#151B31]"
                }`}
              >

                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaq === index}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >

                  <span className="text-sm font-bold leading-7 text-[#17183C] dark:text-white md:text-base">
                    {faq.question}
                  </span>

                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-lg font-bold text-violet-700 transition-transform duration-300 dark:bg-violet-900/40 dark:text-violet-300 ${
                    openFaq === index ? "rotate-45" : ""
                  }`}>
                    +
                  </span>

                </button>

                <div
                  id={`faq-answer-${index}`}
                  hidden={openFaq !== index}
                  className="border-t border-indigo-100 px-6 py-5 dark:border-white/10"
                >
                  <p className="text-sm leading-8 text-gray-600 dark:text-slate-400">
                    {faq.answer}
                  </p>
                </div>

              </div>
            ))}

          </div>

          <div className="mt-10 rounded-2xl border border-indigo-100 bg-[#F8F7FF] p-7 text-center dark:border-white/10 dark:bg-[#151B31]">

            <h3 className="text-lg font-extrabold text-[#17183C] dark:text-white">
              Still Have Questions?
            </h3>

            <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-slate-400">
              Our team would be happy to help you understand more about
              Green-Sphere and how to get started.
            </p>

            <a
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-blue-600 px-7 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1"
            >
              Contact Our Team →
            </a>

          </div>
        </div>
      </section>

<section className="relative isolate overflow-hidden bg-violet-950 px-5 py-16 text-center text-white">

  <div
    className="absolute inset-0 -z-20 bg-cover bg-center"
    style={{
      backgroundImage: "url('/images/nurse5.avif')",
    }}
  />


  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-violet-950/55 via-purple-900/45 to-blue-950/55" />

  <div className="relative z-10 mx-auto max-w-3xl">

    <span className="text-4xl">🚀</span>

    <h2 className="mb-5 mt-5 text-2xl font-extrabold md:text-4xl">
      Your Future in Healthcare Starts Today.
    </h2>

    <p className="mb-8 text-sm leading-8 text-purple-100 md:text-base">
      Stop postponing your academic goals. Take charge of your
      learning, prepare with purpose and let Green-Sphere support
      you every step of the way.
    </p>

    <a
      href="/subscribe"
      className="inline-block rounded-full bg-white px-9 py-4 text-sm font-extrabold text-violet-800 shadow-xl transition hover:scale-105"
    >
      Subscribe to Green-Sphere →
    </a>

    <p className="mt-5 text-xs text-purple-200">
      Learn smarter. Prepare better. Grow professionally.
    </p>

  </div>
</section>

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