'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname()

  const isActive =(path)=>{
    return pathname === path ?"bg-sky-900 text-white rounded-2xl p-4":"bg-white text-black"
  }

  const services = [
    { id: 1, name: 'Home', link: '/' },
    { id: 2, name: 'About', link: '/about' },
    { id: 3, name: 'Services', link: '/services' },
    { id: 4, name: "FAQ'S", link: '/faq' },
    { id: 5, name: 'Contact', link: '/contact' },
  ];

  return (
    <header className="w-full shadow-2xl  relative">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-4">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo2x.png"
            alt="logo"
            width={140}
            height={40}
            className="w-50 md:w-50 h-auto object-contain"
          />
        </Link>

        {/* Desktop Links: مخفية على الموبايل، ظاهرة على الشاشات الكبيرة */}
        <ul className="hidden md:flex items-center gap-6 text-base lg:text-lg">
          {services.map((item) => (
            <li key={item.id} className="hover:opacity-75 transition">
              <Link className={isActive(item.link)} href={item.link}>{item.name}</Link>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="px-4 py-2 rounded-2xl bg-blue-950 text-white font-medium hover:bg-blue-900 transition inline-block"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Menu Button: ظاهر على الموبايل فقط، ومخفي على الشاشات الكبيرة */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-lg border border-gray-700 text-xl leading-none"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Dropdown Menu: تظهر فقط في الموبايل لما isOpen يكون true */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-800 px-4 py-4 space-y-3 bg-white text-center">
          <ul className="flex flex-col gap-3 text-base">
            {services.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  className="block py-1 hover:text-amber-400 transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center mt-3 px-4 py-2 rounded-lg bg-blue-950 text-white font-medium hover:bg-blue-900 transition"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}