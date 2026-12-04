
import React, { useEffect, useState } from "react";

const packages = [
  {
    name: "Regular",
    price: 3000,
    description: "A solid foundation for your exam preparation.",
    features: [
      "Access to regular study materials",
      "Practice questions",
      "Revision support",
      "Study at your own pace",
    ],
  },
  {
    name: "Premium",
    price: 5000,
    description: "More resources to help you prepare with confidence.",
    popular: true,
    features: [
      "Everything in Regular",
      "Additional practice questions",
      "More revision materials",
      "Expanded study resources",
    ],
  },
  {
    name: "Elite",
    price: 8000,
    description: "A more comprehensive study experience.",
    features: [
      "Everything in Premium",
      "Extended study resources",
      "Additional exam practice",
      "Comprehensive revision support",
    ],
  },
];


function MedicalIllustration() {
  return (
    <div className="relative mx-auto flex min-h-[350px] max-w-lg items-center justify-center">

      <div className="absolute h-72 w-72 animate-pulse rounded-full bg-purple-300/30 blur-3xl" />

      <div className="relative flex w-full max-w-[350px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/30 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">

        <img
  src="/images/Medical.gif"
  alt="Medical student studying"
  className="h-64 w-full rounded-2xl object-contain"
/>

        <div className="mt-4 w-full rounded-2xl bg-white px-5 py-4 text-center text-gray-800 shadow-xl">
          <p className="font-extrabold">
            Future Healthcare Professional
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Study. Practice. Succeed.
          </p>
        </div>
      </div>

      <div className="absolute -right-1 top-10 animate-bounce text-3xl">
        🩺
      </div>

      <div className="absolute -left-2 top-1/3 animate-pulse text-3xl">
        ❤️
      </div>

      <div className="absolute bottom-8 right-2 animate-bounce text-2xl">
        💊
      </div>

      <div className="absolute right-4 top-1/2 h-5 w-5 animate-ping rounded-full bg-yellow-300" />
      <div className="absolute left-3 top-2/3 h-4 w-4 animate-ping rounded-full bg-pink-300" />

    </div>
  );
}


export default function Subscription() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("Premium");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const selected = packages.find(
    (item) => item.name === selectedPackage
  );

  async function verifyPayment(reference) {
    setMessage("Checking your payment...");

    try {
      const response = await fetch(
        `/api/payments/verify?reference=${encodeURIComponent(reference)}`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        setMessage(
          result.message ||
            "Payment is not yet confirmed. Please try again shortly."
        );
        return;
      }

      setMessage(
        "Payment confirmed! Your subscription payment was successful."
      );

      window.history.replaceState(
        {},
        "",
        window.location.pathname
      );
    } catch (error) {
      setMessage(
        "We could not verify your payment right now. Please contact support."
      );
    }
  }

  useEffect(() => {
    const savedTheme = localStorage.getItem("green-sphere-theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);

    const params = new URLSearchParams(window.location.search);
    const reference = params.get("reference");

    if (reference) {
      verifyPayment(reference);
    }
  }, []);

  const toggleTheme = () => {
    const nextMode = !darkMode;

    setDarkMode(nextMode);

    localStorage.setItem(
      "green-sphere-theme",
      nextMode ? "dark" : "light"
    );

    document.documentElement.classList.toggle("dark", nextMode);
  };

  const handlePayment = async () => {
    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/payments/initialize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          packageName: selected.name,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.authorization_url) {
        throw new Error(
          result.message || "Unable to start payment. Please try again."
        );
      }

      window.location.href = result.authorization_url;
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-gray-50 text-gray-800 transition-colors duration-300 dark:bg-[#080d1c] dark:text-white">

      {/* FLOATING THEME TOGGLE */}
      <button
        onClick={toggleTheme}
        aria-label="Toggle dark and light mode"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-2xl text-white shadow-2xl transition hover:scale-110"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>


<section
  className="relative overflow-hidden bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 bg-cover bg-center bg-no-repeat px-5 py-16 text-white md:py-24"
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(35, 20, 100, 0.40),
        rgba(15, 35, 100, 0.48)
      ),
      url('/images/nurse001.jpg')
    `,
  }}
>

  <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
  <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl pointer-events-none" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

    <div className="text-center md:text-left">

      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur-sm">
        🌿 GREEN-SPHERE SUBSCRIPTION
      </div>

      <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
        Invest in Your
        <span className="block text-yellow-300">
          Medical Education
        </span>
      </h1>

      <p className="mx-auto max-w-2xl text-base leading-8 text-purple-100 md:mx-0 md:text-lg">
        Prepare smarter for your internal school examinations and
        international professional examinations with study resources
        designed for nursing and other medical students.
      </p>

      <a
        href="#packages"
        className="mt-9 inline-block rounded-full bg-white px-8 py-4 font-bold text-purple-700 shadow-xl transition hover:-translate-y-1 hover:bg-yellow-300"
      >
        Explore Packages ↓
      </a>

    </div>

    <MedicalIllustration />

  </div>

</section>


      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl text-center">

          <span className="font-bold uppercase tracking-widest text-purple-600">
            Choose your learning plan
          </span>

          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
            Affordable Plans. Better Preparation.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600 dark:text-gray-400">
            Choose the subscription that fits your learning needs.
            Strengthen your knowledge, practise questions and make
            your study time count with Green-Sphere.
          </p>

        </div>
      </section>

      <section
        id="packages"
        className="bg-gray-100 px-5 py-20 dark:bg-[#0d1528]"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold md:text-4xl">
              Our Subscription Packages
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Select a package to continue to payment.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {packages.map((item) => (
              <div
                key={item.name}
                className={`relative flex flex-col rounded-3xl border p-8 transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  selectedPackage === item.name
                    ? "border-purple-600 bg-white shadow-xl shadow-purple-500/10 dark:bg-[#17213a]"
                    : "border-gray-200 bg-white dark:border-gray-700 dark:bg-[#111b30]"
                }`}
              >

                {item.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2 text-xs font-bold text-white shadow-lg">
                    MOST POPULAR
                  </span>
                )}

                <h3 className="text-2xl font-extrabold">
                  {item.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {item.description}
                </p>

                <div className="my-7">
                  <span className="text-4xl font-extrabold">
                    ₦{item.price.toLocaleString("en-NG")}
                  </span>

                  <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                    / subscription
                  </span>
                </div>

                <p className="mb-4 font-bold">
                  Package includes:
                </p>

                <ul className="mb-8 flex-1 space-y-4">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300"
                    >
                      <span className="font-bold text-green-500">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    setSelectedPackage(item.name);
                    setMessage("");
                  }}
                  className={`w-full rounded-xl px-5 py-4 font-bold transition ${
                    selectedPackage === item.name
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                      : "border border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white dark:border-purple-400 dark:text-purple-300"
                  }`}
                >
                  {selectedPackage === item.name
                    ? "Selected Package ✓"
                    : `Choose ${item.name}`}
                </button>

              </div>
            ))}

          </div>
        </div>
      </section>

      <section id="payment" className="px-5 py-20">
        <div className="mx-auto max-w-3xl">

          <div className="mb-10 text-center">
            <span className="font-bold uppercase tracking-widest text-purple-600">
              Secure checkout
            </span>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Complete Your Subscription
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Enter your email and continue to secure payment.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl shadow-purple-500/5 dark:border-gray-700 dark:bg-[#111b30] md:p-10">

            <div className="mb-8 rounded-2xl bg-purple-50 p-6 dark:bg-purple-950/30">

              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                YOUR SELECTED PACKAGE
              </p>

              <div className="mt-3 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-extrabold text-purple-700 dark:text-purple-300">
                    {selected.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Green-Sphere subscription
                  </p>
                </div>

                <p className="text-2xl font-extrabold">
                  ₦{selected.price.toLocaleString("en-NG")}
                </p>
              </div>
            </div>

            <label className="mb-2 block text-sm font-bold">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="mb-6 w-full rounded-xl border border-gray-300 bg-gray-50 px-5 py-4 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-200 dark:border-gray-600 dark:bg-[#0b1325] dark:focus:ring-purple-900"
            />

            <div className="mb-6 flex items-center justify-between rounded-xl border border-gray-200 p-4 dark:border-gray-700">

              <div>
                <p className="font-bold">Amount to pay</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Nigerian Naira (NGN)
                </p>
              </div>

              <p className="text-2xl font-extrabold text-purple-600">
                ₦{selected.price.toLocaleString("en-NG")}
              </p>

            </div>

            {message && (
              <div
                role="status"
                className="mb-5 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-800 dark:bg-blue-950/40 dark:text-blue-200"
              >
                {message}
              </div>
            )}

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-5 font-bold text-white shadow-lg shadow-purple-500/20 transition hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Connecting to payment..."
                : `Continue to Pay ₦${selected.price.toLocaleString("en-NG")} →`}
            </button>

            <div className="mt-6 text-center">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                Available payment options are shown at checkout
              </p>

              <p className="mt-2 text-xs leading-6 text-gray-500 dark:text-gray-400">
                Pay by bank transfer from supported banking and wallet
                apps, or use other payment methods made available by
                Paystack for your transaction.
              </p>
            </div>

            <p className="mt-5 text-center text-xs leading-6 text-gray-500 dark:text-gray-400">
              Your subscription is activated only after payment has
              been verified by our server.
            </p>

          </div>
        </div>
      </section>


<section
  className="relative overflow-hidden bg-gradient-to-br from-purple-700 to-blue-700 bg-cover bg-center bg-no-repeat px-5 py-16 text-center text-white md:py-20"
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(45, 20, 110, 0.30),
        rgba(20, 35, 110, 0.38)
      ),
      url('/images/nurse002.jpg')
    `,
  }}
>

  <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />

  <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

  <div className="relative z-10 mx-auto max-w-5xl">

    <h2 className="text-3xl font-extrabold md:text-4xl">
      Your Future in Healthcare Deserves Preparation
    </h2>

    <p className="mx-auto mt-5 max-w-3xl leading-8 text-purple-100">
      Build your confidence, strengthen your understanding and
      make your study time count with Green-Sphere.
    </p>

    <a
      href="#packages"
      className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-bold text-purple-700 shadow-xl transition hover:-translate-y-1 hover:bg-yellow-300"
    >
      Start Preparing Today →
    </a>

  </div>

</section>


    </div>
  );
}
