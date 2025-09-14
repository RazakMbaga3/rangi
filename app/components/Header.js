"use client";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services", dropdown: [
      { label: "UI/UX Design", href: "/services#uiux" },
      { label: "Web Development", href: "/services#web" },
      { label: "Branding", href: "/services#branding" },
    ] },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-md shadow-sm transition-all">
      <div className="w-full px-4 py-3 flex items-center justify-between">
        <a href="/">
          <Image
            src="/images/logolong.png"
            alt="Rangi Logo"
            width={160}
            height={40}
            priority
            className="h-10 w-auto object-contain"
          />
        </a>
        <nav>
          <ul className="flex gap-6 relative">
            {navLinks.map((link, idx) => (
              <li key={link.label} className="relative group">
                <a
                  href={link.href}
                  className="text-gray-700 hover:text-brand-blue font-medium transition-colors duration-200 px-2 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  onMouseEnter={() => link.dropdown && setOpenDropdown(idx)}
                  onMouseLeave={() => link.dropdown && setOpenDropdown(null)}
                  onFocus={() => link.dropdown && setOpenDropdown(idx)}
                  onBlur={() => link.dropdown && setOpenDropdown(null)}
                >
                  {link.label}
                </a>
                {link.dropdown && (
                  <div
                    className={`absolute left-0 top-full mt-2 min-w-[180px] bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 ${openDropdown === idx ? 'opacity-100 pointer-events-auto' : 'pointer-events-none'}`}
                    onMouseEnter={() => setOpenDropdown(idx)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <ul className="py-2">
                      {link.dropdown.map((item) => (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            className="block px-4 py-2 text-gray-700 hover:bg-brand-blue/10 hover:text-brand-blue transition-colors duration-150"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
