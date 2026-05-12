"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavigation = (role) => {
    setIsOpen(false)
    router.push(`/login?role=${role}`)
  }

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Jobs", path: "/jobs" },
    { name: "Companies", path: "/companies" },
    { name: "Courses", path: "/courses" },
    { name: "Blogs", path: "/blogs" },
    { name: "FAQs", path: "/faqs" },
    { name: "Contact", path: "/contact" },
  ]

  const isActive = (path) => {
    if (path === "/") return pathname === "/"
    return pathname.startsWith(path)
  }

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#06152B]/90 backdrop-blur-xl shadow-2xl border-b border-white/10"
          : "bg-[#06152B]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3 group">

            <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-white p-1 shadow-lg">
              <Image
                src="/allfastaap.jpeg"
                alt="AllFastApp Logo"
                fill
                sizes="48px"
                priority
                className="object-contain rounded-lg group-hover:scale-105 transition duration-300"
              />
            </div>

            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-extrabold tracking-wide">
                <span className="text-white">All</span>
                <span className="text-blue-400">Fast</span>
                <span className="text-cyan-300">App</span>
              </span>

              <span className="text-xs text-gray-300 font-medium tracking-wide">
                Career Growth Platform
              </span>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`relative text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? "text-cyan-300"
                    : "text-gray-200 hover:text-cyan-300"
                }`}
              >
                {link.name}

                {isActive(link.path) && (
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-cyan-300 rounded-full"></span>
                )}
              </Link>
            ))}
          </div>

          {/* DESKTOP BUTTONS */}
          <div className="hidden lg:flex items-center gap-4">

            <button
              onClick={() => handleNavigation("jobseeker")}
              className="px-6 py-2.5 rounded-full border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-[#06152B] transition-all duration-300 font-semibold"
            >
              Jobseeker
            </button>

            <button
              onClick={() => handleNavigation("employer")}
              className="px-6 py-2.5 rounded-full bg-cyan-400 text-[#06152B] hover:bg-cyan-300 transition-all duration-300 shadow-lg font-bold"
            >
              Employer
            </button>

          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 rounded-lg hover:bg-white/10 transition"
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <X size={30} />
              ) : (
                <Menu size={30} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden bg-[#081B36]/95 backdrop-blur-xl border-t border-white/10 shadow-2xl">

          <div className="px-6 py-6 space-y-5">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`block text-base font-medium transition ${
                  isActive(link.path)
                    ? "text-cyan-300"
                    : "text-gray-200 hover:text-cyan-300"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-5 border-t border-white/10 space-y-4">

              <button
                onClick={() => handleNavigation("jobseeker")}
                className="w-full py-3 rounded-full border border-cyan-400 text-cyan-300 font-semibold hover:bg-cyan-400 hover:text-[#06152B] transition-all duration-300"
              >
                Jobseeker
              </button>

              <button
                onClick={() => handleNavigation("employer")}
                className="w-full py-3 rounded-full bg-cyan-400 text-[#06152B] font-bold hover:bg-cyan-300 transition-all duration-300 shadow-lg"
              >
                Employer
              </button>

            </div>
          </div>
        </div>
      )}
    </nav>
  )
}