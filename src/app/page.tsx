"use client";

import {
  Smartphone,
  BarChart3,
  ArrowRight,
  Star,
  Mail,
  Phone,
  Globe,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  CheckCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import Loader from "./Loader";

// Remove unused testimonials array

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);

  // Hide loader after 4.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (showLoader) {
    return <Loader />;
  }

  // Modern, conversion-focused landing page
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 to-white flex flex-col items-center justify-center px-4">
      <section className="max-w-2xl w-full text-center pt-16">
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 mb-6 leading-tight animate-fadeIn">
          Get Your Website or Web App Built & Launched in Days
        </h1>

        <p className="text-xl md:text-2xl text-gray-700 mb-8 font-light animate-fadeIn">
          We help entrepreneurs, startups, and businesses launch beautiful,
          high-converting websites and web apps—fast.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-4">
          <button className="bg-yellow-400 text-blue-900 px-8 py-4 text-xl font-semibold rounded hover:bg-yellow-500 transition-colors shadow-lg animate-pulse border-2 border-blue-700">
            Get Your <span className="font-bold ">FREE</span> Quote
          </button>
          <a
            href="https://wa.me/917289902665"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-blue-700 text-blue-700 px-8 py-4 text-xl font-semibold rounded hover:bg-blue-50 transition-colors animate-pulse flex items-center justify-center"
          >
            <Phone className="mr-2 h-5 w-5" /> WhatsApp Us
          </a>
        </div>
        <div className="mb-8">
          <span className="inline-block bg-blue-700 text-yellow-300 px-4 py-2 rounded font-semibold shadow">
            Consultation is FREE!
          </span>
        </div>

        <ul className="text-left text-lg text-blue-900 mb-8 space-y-4 animate-fadeInUp">
          <li className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500 animate-spin" />
            <span className="text-yellow-500 font-bold">✓</span>Custom design &
            branding
          </li>
          <li className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-green-500 animate-bounce" />
            <span className="text-yellow-500 font-bold">✓</span>Mobile-first,
            blazing fast
          </li>
          <li className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-500 animate-bounce" />
            <span className="text-yellow-500 font-bold">✓</span>SEO & analytics
            ready
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-700 animate-bounce" />
            <span className="text-yellow-500 font-bold">✓</span>Expert support &
            quick turnaround
          </li>
        </ul>
        {/* Founder Section - moved below main heading */}
        <div className="bg-white rounded-lg p-6 mb-8 shadow-lg border border-blue-200">
          <h2 className="text-3xl font-bold text-blue-900 mb-2">
            Meet Our Founder
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            Hi, I&apos;m Shivam Goyal—a professional who knows what a brand is
            and how to build it. With years of experience launching successful
            digital products, I help businesses stand out and grow fast. I
            believe in quality, speed, and building brands that last.
          </p>
          <a
            href="https://www.linkedin.com/in/shivamgoyall"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2 bg-blue-700 text-yellow-300 rounded font-semibold hover:bg-blue-800 transition-colors shadow"
          >
            <Linkedin className="mr-2 h-5 w-5" /> Connect with me on LinkedIn
          </a>
        </div>
        {/* <div className="bg-blue-50 rounded-lg p-6 text-left text-blue-900 shadow-lg mb-8 border border-blue-200">
          <h2 className="text-2xl font-bold mb-2 text-blue-900 flex flex-wrap items-center gap-2">
           
          </h2>
          <div className="flex flex-col gap-3 md:gap-2 md:flex-row md:flex-wrap">
            <p className="mb-2 flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-700 animate-bounce" />
              Email:{" "}
              <a
                href="mailto:shivamgoyalfbd11@gmail.com"
                className="text-blue-700 underline break-all"
              >
                shivamgoyalfbd11@gmail.com
              </a>
            </p>
            <p className="mb-2 flex items-center gap-2">
              <Phone className="h-5 w-5 text-green-700 animate-bounce" />
              Call:{" "}
              <a href="tel:+917289902665" className="text-blue-700 underline">
                7289902665
              </a>
            </p>
            <p className="mb-2 flex items-center gap-2">
              <span className="h-5 w-5" style={{ display: "inline-block" }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  fill="#25D366"
                  className="h-5 w-5"
                >
                  <path
                    d="M16 3C9.373 3 4 8.373 4 15c0 2.385.668 4.66 1.934 6.66L4 29l7.49-1.91A12.96 12.96 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.98 0-3.91-.52-5.6-1.51l-.4-.23-4.45 1.14 1.19-4.34-.26-.42A9.93 9.93 0 016 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.13-7.47c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.4-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.51.14-.17.18-.29.28-.48.09-.19.05-.36-.02-.5-.07-.14-.61-1.47-.84-2.01-.22-.54-.45-.47-.61-.48-.16-.01-.36-.01-.56-.01-.19 0-.5.07-.76.36-.26.29-1 1-.97 2.43.03 1.43.98 2.81 1.12 3 .14.19 2.02 3.09 4.9 4.21.68.27 1.21.43 1.62.55.68.22 1.3.19 1.79.12.55-.08 1.65-.67 1.88-1.32.23-.65.23-1.21.16-1.32-.07-.11-.25-.18-.53-.32z"
                    width="100%"
                  />
                </svg>
              </span>
              WhatsApp:{" "}
              <a
                href="https://wa.me/917289902665"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-700 underline"
              >
                7289902665
              </a>
            </p>
            <p className="mb-2 flex items-center gap-2">
              <Instagram className="h-5 w-5" style={{ color: "#C13584" }} />
              Instagram:{" "}
              <a
                href="https://instagram.com/buildandlaunch.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-500 underline break-all"
              >
                @buildandlaunch.co
              </a>
            </p>
            <p className="mb-2 flex items-center gap-2">
              <Linkedin className="h-5 w-5 text-blue-700 animate-bounce" />
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/shivamgoyall"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline break-all"
              >
                shivamgoyall
              </a>
            </p>
          </div>
        </div> */}
        {/* <div className="bg-blue-50 rounded-lg p-6 text-left text-blue-900 shadow-lg mb-8 border border-blue-200">
          <h2 className="text-2xl font-bold mb-2 text-blue-900">Contact & Social</h2>
          <p className="mb-2">Email: <a href="mailto:shivamgoyalfbd11@gmail.com" className="text-blue-700 underline">shivamgoyalfbd11@gmail.com</a></p>
          <p className="mb-2">Call: <a href="tel:+917289902665" className="text-blue-700 underline">7289902665</a></p>
          <p className="mb-2">WhatsApp: <a href="https://wa.me/917289902665" target="_blank" rel="noopener noreferrer" className="text-green-700 underline">7289902665</a></p>
          <p className="mb-2">Instagram: <a href="https://instagram.com/buildandlaunch.co" target="_blank" rel="noopener noreferrer" className="text-yellow-500 underline">@buildandlaunch.co</a></p>
        </div> */}
      </section>
      <section className="max-w-2xl w-full text-center py-8">
        <h3 className="text-2xl font-bold text-blue-900 mb-4">
          Recent Projects
        </h3>
        <div className="flex flex-col gap-6 mb-8">
          <a
            href="https://www.artistto.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white border border-blue-200 rounded-lg shadow p-4 hover:bg-blue-50 transition"
          >
            <img
              src="https://www.artistto.com/logo512.png"
              alt="Artistto"
              className="h-10 w-10 rounded-full border border-blue-100 shadow"
            />
            <span className="font-semibold text-blue-900">Artistto.com</span>
            <ArrowRight className="h-5 w-5 text-blue-400" />
          </a>
          <a
            href="https://sauceaudio.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white border border-blue-200 rounded-lg shadow p-4 hover:bg-blue-50 transition"
          >
            <img
              src="https://sauceaudio.com/wp-content/uploads/2025/04/cropped-Favicon-180x180.png"
              alt="SauceAudio"
              className="h-10 w-10 rounded-full border border-blue-100 shadow"
            />
            <span className="font-semibold text-blue-900">SauceAudio.com</span>
            <ArrowRight className="h-5 w-5 text-blue-400" />
          </a>
        </div>
        <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-4 mb-8 flex flex-col items-center">
          <h4 className="text-xl font-bold text-yellow-700 mb-2 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500 animate-spin" />
            We&apos;re Hiring Freelancers!
          </h4>
          <p className="text-blue-900 mb-2">
            Web developers & UI/UX designers can drop their CV at{" "}
            <a
              href="mailto:shivamgoyalfbd11@gmail.com"
              className="text-blue-700 underline"
            >
              shivamgoyalfbd11@gmail.com
            </a>
          </p>
        </div>
        <h3 className="text-2xl font-bold text-blue-900 mb-4">
          What Our Clients Say
        </h3>
        <div className="space-y-6">
          <blockquote className="bg-blue-50 rounded-lg p-4 text-blue-900 shadow border border-blue-200">
            <span className="text-lg italic">
              “They built and launched our web app in record time! Highly
              recommended.”
            </span>
            <div className="mt-2 text-sm text-blue-700">
              — Amit Patel, StartupX
            </div>
          </blockquote>
          <blockquote className="bg-blue-50 rounded-lg p-4 text-blue-900 shadow border border-blue-200">
            <span className="text-lg italic">
              “Professional, fast, and reliable. Our website was live in days.”
            </span>
            <div className="mt-2 text-sm text-blue-700">
              — Emily Chen, RetailPro
            </div>
          </blockquote>
          <blockquote className="bg-blue-50 rounded-lg p-4 text-blue-900 shadow border border-blue-200">
            <span className="text-lg italic">
              “The team made launching our product seamless and stress-free.”
            </span>
            <div className="mt-2 text-sm text-blue-700">
              — John Smith, TechFlow
            </div>
          </blockquote>
        </div>
        <div className="my-8">
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://instagram.com/buildandlaunch.co"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram
                className="h-7 w-7 transition-transform duration-300 hover:scale-125"
                style={{ color: "#C13584" }}
              />
            </a>
            <a
              href="https://wa.me/917289902665"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone
                className="h-7 w-7 transition-transform duration-300 hover:scale-125"
                style={{ color: "#25D366" }}
              />
            </a>
            <a href="mailto:shivamgoyalfbd11@gmail.com">
              <Mail
                className="h-7 w-7 transition-transform duration-300 hover:scale-125"
                style={{ color: "#0072C6" }}
              />
            </a>
            <a
              href="https://www.linkedin.com/in/shivamgoyall"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin
                className="h-7 w-7 transition-transform duration-300 hover:scale-125"
                style={{ color: "#0077B5" }}
              />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Twitter
                className="h-7 w-7 transition-transform duration-300 hover:scale-125"
                style={{ color: "#1DA1F2" }}
              />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <Facebook
                className="h-7 w-7 transition-transform duration-300 hover:scale-125"
                style={{ color: "#1877F3" }}
              />
            </a>
          </div>
        </div>
        <div className="mt-8 text-blue-700 text-sm font-light">
          &copy; 2025 BuildAndLaunch.co. All rights reserved.
        </div>
      </section>
    </main>
  );
}
