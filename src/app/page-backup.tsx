"use client";

import {
  Smartphone,
  Scale,
  Video,
  Monitor,
  BarChart3,
  Figma,
  ArrowRight,
  Star,
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Twitter,
  Facebook,
  Menu,
  X,
  CheckCircle
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Smartphone,
    title: "App Development",
    description: "Native & cross-platform mobile applications for iOS and Android"
  },
  {
    icon: Scale,
    title: "Legal Advice",
    description: "Expert legal consultation for business setup and compliance"
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "Professional video editing and post-production services"
  },
  {
    icon: Monitor,
    title: "Website & Software Development",
    description: "Custom websites and software solutions for your business"
  },
  {
    icon: BarChart3,
    title: "Custom Dashboards",
    description: "Data visualization and analytics dashboards"
  },
  {
    icon: Figma,
    title: "Figma Designing",
    description: "UI/UX design and prototyping in Figma"
  }
];

const testimonials = [
  {
    quote: "BuildAndLaunch transformed our startup idea into a successful mobile app. Their expertise and dedication are unmatched.",
    author: "Sarah Johnson",
    company: "TechStart Inc."
  },
  {
    quote: "The legal advice and app development services were exactly what we needed to launch our business internationally.",
    author: "Michael Chen",
    company: "Global Solutions Ltd."
  },
  {
    quote: "Exceptional quality in video editing and custom dashboard development. Highly recommended!",
    author: "Emma Rodriguez",
    company: "Creative Agency Pro"
  }
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white sticky top-0 z-50 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-xl font-light tracking-wide">
                <span className="font-normal">Build</span>
                <span className="text-gray-300">And</span>
                <span className="font-normal">Launch</span>
                <span className="text-gray-400">.co</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-300 hover:text-white transition-colors text-sm font-light">Home</a>
              <a href="#services" className="text-gray-300 hover:text-white transition-colors text-sm font-light">Services</a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors text-sm font-light">About</a>
              <a href="#portfolio" className="text-gray-300 hover:text-white transition-colors text-sm font-light">Portfolio</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors text-sm font-light">Contact</a>
            </nav>

            <div className="hidden md:block">
              <button className="bg-white text-black px-6 py-2 text-sm font-medium hover:bg-gray-100 transition-colors">
                Get Quote
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white focus:outline-none"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-800">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#home" className="block px-3 py-2 text-gray-300 hover:text-white text-sm" onClick={() => setIsMenuOpen(false)}>Home</a>
                <a href="#services" className="block px-3 py-2 text-gray-300 hover:text-white text-sm" onClick={() => setIsMenuOpen(false)}>Services</a>
                <a href="#about" className="block px-3 py-2 text-gray-300 hover:text-white text-sm" onClick={() => setIsMenuOpen(false)}>About</a>
                <a href="#portfolio" className="block px-3 py-2 text-gray-300 hover:text-white text-sm" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
                <a href="#contact" className="block px-3 py-2 text-gray-300 hover:text-white text-sm" onClick={() => setIsMenuOpen(false)}>Contact</a>
                <div className="px-3 py-2">
                  <button className="w-full bg-white text-black px-6 py-2 text-sm font-medium hover:bg-gray-100 transition-colors">
                    Get Quote
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-8 leading-tight">
            Build, Launch &amp; Grow
            <span className="block text-gray-600 font-extralight">Your Business</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Expert digital solutions including app development, legal advice, video editing, and custom dashboards for startups and enterprises worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white px-8 py-4 text-sm font-medium hover:bg-gray-800 transition-colors">
              Explore Services
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-4 text-sm font-medium hover:bg-gray-50 transition-colors">
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-6">
              Our <span className="font-normal">Services</span>
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="group p-8 bg-gray-50 hover:bg-black transition-all duration-300 cursor-pointer">
                  <div className="flex items-center justify-center w-12 h-12 mb-6">
                    <IconComponent className="h-8 w-8 text-black group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 group-hover:text-white mb-4 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-300 font-light leading-relaxed transition-colors">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-8">
                About <span className="font-normal">BuildAndLaunch</span>
              </h2>
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-6">
                We are a team of experts dedicated to helping businesses transform their ideas into successful digital products. With years of experience across multiple industries, we provide end-to-end solutions that drive growth and innovation.
              </p>
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-8">
                From initial concept to market launch, we partner with you every step of the way, ensuring your vision becomes reality with precision and excellence.
              </p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-light text-gray-900">50+</div>
                  <div className="text-sm text-gray-600 font-light">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-light text-gray-900">25+</div>
                  <div className="text-sm text-gray-600 font-light">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-light text-gray-900">5+</div>
                  <div className="text-sm text-gray-600 font-light">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-black h-96 w-full flex items-center justify-center">
                <div className="text-white text-center">
                  <Monitor className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-sm font-light opacity-75">Excellence in Digital Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-6">
              Client <span className="font-normal">Testimonials</span>
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              What our clients say about working with us
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 bg-gray-50 border-l-4 border-black">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 text-gray-900 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 font-light leading-relaxed mb-6 italic">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div>
                  <div className="font-medium text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-600 font-light">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-light text-gray-900 mb-6">
              Our <span className="font-normal">Portfolio</span>
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
              A showcase of our recent projects and successful deliveries
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="bg-black h-64 w-full flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                  <div className="text-white text-center">
                    <Monitor className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="text-sm font-light opacity-75">Project {item}</p>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Project Title {item}</h3>
                  <p className="text-gray-600 font-light text-sm">
                    Brief description of the project and its key features.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-light mb-6">
              Get In <span className="font-normal">Touch</span>
            </h2>
            <p className="text-lg text-gray-300 font-light max-w-2xl mx-auto">
              Ready to bring your ideas to life? Let&apos;s discuss your project.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl font-light mb-8">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-4 text-gray-400" />
                  <span className="text-gray-300 font-light">hello@buildandlaunch.co</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-4 text-gray-400" />
                  <span className="text-gray-300 font-light">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-4 text-gray-400" />
                  <span className="text-gray-300 font-light">Global Remote Team</span>
                </div>
                <div className="flex items-center">
                  <Globe className="h-5 w-5 mr-4 text-gray-400" />
                  <span className="text-gray-300 font-light">buildandlaunch.co</span>
                </div>
              </div>
              
              <div className="mt-12">
                <h4 className="text-lg font-light mb-6">Follow Us</h4>
                <div className="flex space-x-4">
                  <Linkedin className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                  <Twitter className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                  <Facebook className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                </div>
              </div>
            </div>
            
            <div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="text"
                      placeholder="First Name"
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    rows={6}
                    placeholder="Your Message"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors resize-none"
                  ></textarea>
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full bg-white text-black px-8 py-4 font-medium hover:bg-gray-100 transition-colors flex items-center justify-center"
                  >
                    Send Message
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-xl font-light tracking-wide mb-4">
                <span className="font-normal">Build</span>
                <span className="text-gray-400">And</span>
                <span className="font-normal">Launch</span>
                <span className="text-gray-500">.co</span>
              </div>
              <p className="text-gray-400 font-light text-sm leading-relaxed">
                Transform your ideas into successful digital products with our expert team.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-medium mb-4 text-gray-300">Services</h4>
              <ul className="space-y-2 text-sm font-light text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">App Development</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Legal Advice</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Video Editing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Web Development</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-medium mb-4 text-gray-300">Company</h4>
              <ul className="space-y-2 text-sm font-light text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-medium mb-4 text-gray-300">Legal</h4>
              <ul className="space-y-2 text-sm font-light text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm font-light">
            <p>&copy; 2025 BuildAndLaunch.co. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
