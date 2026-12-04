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


const contactFAQs = [
  {
    question: "Can I contact Green-Sphere if I need help understanding a nursing topic?",
    answer: "Yes. Send us a message explaining the nursing topic or concept you are finding difficult. Include the course or subject and, where possible, the specific area you need help with so we can understand your question."
  },
  {
    question: "How can I find the nursing courses available on Green-Sphere?",
    answer: "You can visit the Courses section from the main navigation on the website. It provides an overview of the nursing subjects and learning areas available on Green-Sphere."
  },
  {
    question: "What should I do if I experience a problem while using the website?",
    answer: "Use the contact form to describe the problem. Tell us which page you were visiting, what you were trying to do, and what happened. If an error message appeared, include its wording in your message."
  },
  {
    question: "How long does it take to receive a response?",
    answer: "Response times may vary depending on the number and nature of messages received. Please provide a clear subject and a valid email address so we can understand your enquiry and respond appropriately."
  },
  {
    question: "Can I suggest a nursing topic or learning resource?",
    answer: "Absolutely. We welcome suggestions for nursing topics, study materials, and learning resources that could support students. Send your idea through the contact form and include a short explanation of what you would like to see."
  },
  {
    question: "How can I report an error in a study resource?",
    answer: "Please contact us with the name of the resource or topic and describe the information you believe is incorrect. If possible, include the specific section so it can be identified more easily."
  },
  {
    question: "Can I contact Green-Sphere about partnerships or collaboration?",
    answer: "Yes. Select a clear subject for your message and explain the purpose of your proposed collaboration, the people or organisations involved, and how you think we could work together."
  },
  {
    question: "What information should I include when sending a message?",
    answer: "Include your name, a working email address, a brief subject, and a clear description of your question or request. Providing relevant details helps us understand how best to assist you."
  }
];

const CONTACT_EMAIL = "your-email@example.com";
const CONTACT_PHONE = "+234 9159239169";


const socialLinks = [
  {
    name: "Instagram",
    icon: <FaInstagram />,
    url: "https://www.instagram.com/YOUR_USERNAME/",
    color: "hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-500 hover:to-orange-400",
  },
  {
    name: "TikTok",
    icon: <FaTiktok />,
    url: "https://www.tiktok.com/@princesshachikaru",
    color: "hover:bg-black",
  },
  {
    name: "Facebook",
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/YOUR_USERNAME",
    color: "hover:bg-blue-600",
  },
  {
    name: "X",
    icon: <FaXTwitter />,
    url: "https://x.com/YOUR_USERNAME",
    color: "hover:bg-black",
  },
  {
    name: "Snapchat",
    icon: <FaSnapchat />,
    url: "https://www.snapchat.com/add/YOUR_USERNAME",
    color: "hover:bg-yellow-400 hover:text-black",
  },
  {
    name: "YouTube",
    icon: <FaYoutube />,
    url: "https://www.youtube.com/@gsv-versatile?si=sRXV9UItbZXsY9hj",
    color: "hover:bg-red-600",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedinIn />,
    url: "https://www.linkedin.com/company/YOUR_USERNAME/",
    color: "hover:bg-blue-700",
  },
  {
    name: "Telegram",
    icon: <FaTelegram />,
    url: "https://t.me/YOUR_USERNAME",
    color: "hover:bg-sky-500",
  },
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    url: "https://wa.me/2349159239169",
    color: "hover:bg-green-500",
  },
];


export default function Contact() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("green-sphere-theme") === "dark";
    } catch {
      return false;
    }
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // Apply and save theme
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";

    try {
      localStorage.setItem("green-sphere-theme", isDark ? "dark" : "light");
    } catch (error) {
      console.warn("Could not save theme preference:", error);
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((previous) => !previous);
  };

  // Handle form inputs
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus("");
  };

  // Email submission
  const handleSubmit = (event) => {
    event.preventDefault();

    const { name, email, subject, message } = formData;

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
      `Hello Green-Sphere,\n\nMy name is ${name}.\nMy email address is ${email}.\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

    setStatus("Your email application should open with your message.");
  };

  const inputStyle =
    "w-full rounded-xl border border-indigo-100 bg-white px-4 py-3.5 text-sm text-[#17183C] outline-none transition duration-300 placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-white/10 dark:bg-[#0D1020] dark:text-white dark:focus:border-violet-400 dark:focus:ring-violet-900/40";

  return (
    <div className="min-h-screen bg-[#F7F8FF] text-[#17183C] transition-colors duration-300 dark:bg-[#0D1020] dark:text-slate-100">

      <header className="sticky top-0 z-50 border-b border-indigo-100/80 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#11162A]/95">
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
            <a href="/about" className="transition hover:text-violet-700">About Us</a>
            <a href="/#features" className="transition hover:text-violet-700">Why Green-Sphere</a>
            <a href="/contact" className="font-bold text-violet-700 dark:text-violet-400">Contact</a>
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-indigo-100 bg-white text-lg shadow-sm transition-all hover:scale-110 dark:border-white/15 dark:bg-white/5"
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            <a
              href="#contact-form"
              className="hidden rounded-lg bg-[#39218A] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-700 sm:inline-flex"
            >
              Get in Touch →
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
              { name: "Courses", link: "/#courses", icon: "📚" },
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

      <section className="relative overflow-hidden px-5 py-20 text-center text-white md:py-28">

        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/contact1.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/60 via-purple-900/60 to-blue-900/60"></div>
        </div>

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-5 inline-block rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold">
            We'd Love to Hear From You
          </span>

          <h1 className="mb-5 text-3xl font-extrabold leading-tight md:text-5xl">
            Let's Start a <span className="text-blue-200">Conversation</span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-8 text-purple-100 md:text-base">
            Have a question about our nursing courses, need assistance, or
            simply want to connect? We're always happy to hear from you.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8FF] px-5 py-16 transition-colors duration-300 dark:bg-[#0D1020] md:py-20">
        <div className="mx-auto max-w-7xl">

          {/* SECTION INTRO */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-violet-100 px-5 py-2 text-xs font-extrabold uppercase tracking-[2px] text-violet-800 dark:bg-violet-900/30 dark:text-violet-300">
              Let's Connect
            </span>

            <h2 className="mt-5 text-2xl font-extrabold leading-tight text-[#17183C] dark:text-white md:text-4xl">
              We're Always Happy to
              <span className="block text-violet-700 dark:text-violet-400">
                Hear From You
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 dark:text-slate-400">
              Whether you have a question, need guidance, or want to learn
              more about Green-Sphere, our team is ready to help.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">

            <div className="w-full rounded-3xl border border-indigo-100 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#151B31] sm:p-9">

              <div className="mb-8">
                <span className="text-xs font-extrabold uppercase tracking-[2px] text-violet-700 dark:text-violet-400">
                  Contact Information
                </span>

                <h3 className="mt-3 text-xl font-extrabold text-[#17183C] dark:text-white md:text-2xl">
                  We're Here to Help You
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-slate-400">
                  Have questions about our nursing courses or learning
                  opportunities? Reach out to us through any of the channels below.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                <div className="flex items-center gap-4 rounded-2xl border border-indigo-100 bg-[#F8F7FF] p-5 dark:border-white/10 dark:bg-[#0D1020]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-xl dark:bg-violet-900/40">
                    ✉️
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-[#17183C] dark:text-white">Email Address</h4>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block break-all text-sm text-gray-600 hover:text-violet-700 dark:text-slate-400">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-indigo-100 bg-[#F8F7FF] p-5 dark:border-white/10 dark:bg-[#0D1020]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-xl dark:bg-blue-900/40">
                    📞
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#17183C] dark:text-white">Phone Number</h4>
                    <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="mt-1 block text-sm text-gray-600 hover:text-violet-700 dark:text-slate-400">
                      {CONTACT_PHONE}
                    </a>
                  </div>
                </div>

                <a
  href="https://chat.whatsapp.com/YOUR_GROUP_INVITE_LINK"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-4 rounded-2xl border border-indigo-100 bg-[#F8F7FF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-lg dark:border-white/10 dark:bg-[#0D1020] dark:hover:border-green-500/50"
>
  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-xl dark:bg-green-900/40">
    🌍
  </div>

  <div>
    <h4 className="text-sm font-bold text-[#17183C] dark:text-white">
      Our Community
    </h4>

    <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-slate-400">
      Connecting nursing learners around the world.
    </p>

    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400">
      Join our WhatsApp community →
      <br />
      Click me!!!
    </span>
  </div>
</a>

              </div>

              <div className="mt-8 border-t border-indigo-100 pt-7 dark:border-white/10">
                <h4 className="text-base font-extrabold text-[#17183C] dark:text-white">
                  Connect With Us
                </h4>

                <p className="mb-5 mt-2 text-sm leading-6 text-gray-600 dark:text-slate-400">
                  Follow us and stay connected with the Green-Sphere community.
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit Green-Sphere on ${social.name}`}
                      title={social.name}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100 bg-white text-lg font-bold text-gray-700 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white hover:shadow-md dark:border-white/10 dark:bg-[#0D1020] dark:text-white ${social.color}`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div
              id="contact-form"
              className="w-full scroll-mt-28 rounded-3xl border border-indigo-100 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#151B31] sm:p-9"
            >

              <div className="mb-8">
                <span className="text-xs font-extrabold uppercase tracking-[2px] text-violet-700 dark:text-violet-400">
                  Send Us a Message
                </span>

                <h3 className="mt-3 text-xl font-extrabold text-[#17183C] dark:text-white md:text-2xl">
                  Let's Talk About Your Goals
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-slate-400">
                  Complete the form below. Tell us how we can assist you,
                  and we'll be happy to hear from you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-gray-700 dark:text-slate-300">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-gray-700 dark:text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    autoComplete="email"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-2 block text-sm font-bold text-gray-700 dark:text-slate-300">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-gray-700 dark:text-slate-300">
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows={6}
                    required
                    className={`${inputStyle} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-700 to-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  Send Message
                  <span className="text-xl">➜</span>
                </button>

                {status && (
                  <p role="status" className="text-center text-sm text-violet-700 dark:text-violet-400">
                    {status}
                  </p>
                )}

                <p className="text-center text-xs leading-6 text-gray-500 dark:text-slate-500">
                  Your email application will open with your message ready to send.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-5 py-20 dark:bg-[#11162A] md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-violet-100/60 blur-3xl dark:bg-violet-900/10" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl dark:bg-blue-900/10" />

        <div className="relative z-10 mx-auto max-w-5xl">

          <div className="mx-auto mb-14 flex max-w-2xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-5 py-2 text-xs font-extrabold uppercase tracking-[2px] text-violet-800 dark:border-violet-400/20 dark:bg-violet-900/20 dark:text-violet-300">
              <span>✦</span>
              Help &amp; Support
            </span>

            <h2 className="mt-6 w-full text-center text-3xl font-extrabold leading-tight text-[#17183C] dark:text-white md:text-4xl">
              Frequently Asked
              <span className="block text-violet-700 dark:text-violet-400">
                Questions
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-8 text-gray-600 dark:text-slate-400 md:text-base">
              Have something you'd like to know before reaching out?
              Find answers to common questions about contacting Green-Sphere,
              getting assistance, and sharing your feedback.
            </p>
          </div>

          <div className="space-y-4">
            {contactFAQs.map((faq, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  openFaq === index
                    ? "border-violet-300 bg-violet-50/60 shadow-md shadow-violet-100/40 dark:border-violet-500/40 dark:bg-[#1B2140]"
                    : "border-indigo-100 bg-[#F9FAFF] hover:border-violet-200 dark:border-white/10 dark:bg-[#151B31] dark:hover:border-violet-500/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                  aria-controls={`contact-faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left sm:px-8"
                >
                  <span className="flex items-start gap-4">
                    <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors ${
                      openFaq === index
                        ? "bg-violet-700 text-white"
                        : "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300"
                    }`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-sm font-bold leading-7 text-[#17183C] dark:text-white md:text-base">
                      {faq.question}
                    </span>
                  </span>

                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl transition-all duration-300 ${
                    openFaq === index
                      ? "rotate-180 bg-violet-700 text-white"
                      : "bg-white text-violet-700 shadow-sm dark:bg-[#0D1020] dark:text-violet-300"
                  }`}>
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={`contact-faq-answer-${index}`}
                  hidden={openFaq !== index}
                >
                  <div className="border-t border-violet-100 px-6 pb-6 pt-5 dark:border-white/10 sm:px-8 sm:pl-[76px]">
                    <p className="text-sm leading-8 text-gray-600 dark:text-slate-300">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-blue-50 p-8 text-center dark:border-white/10 dark:from-[#1B2140] dark:via-[#171B32] dark:to-[#14213B] md:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-700 to-blue-600 text-2xl text-white shadow-lg">
              ✉
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-[#17183C] dark:text-white md:text-2xl">
              Still Have Questions?
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-600 dark:text-slate-400">
              Couldn't find the answer you were looking for?
              Send us a message and let us know how we can help.
            </p>

            <a
              href="#contact-form"
              className="mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-700 to-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Contact Our Team
              <span className="text-lg">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-14 text-center text-white">

        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/contact.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-900/60 to-blue-900/60"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <h2 className="mb-4 text-2xl font-extrabold md:text-3xl">
            Your Nursing Journey Matters
          </h2>

          <p className="mb-8 text-sm leading-7 text-purple-100">
            Keep learning, keep growing, and let Green-Sphere be part of your
            journey towards becoming an excellent healthcare professional.
          </p>

          <a href="course" className="inline-block rounded-full bg-white px-8 py-3 text-sm font-bold text-violet-800 shadow-lg transition hover:scale-105">
            Explore Our Courses →
          </a>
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