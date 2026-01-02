"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-zinc-900 text-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <h1 className="font-playfair text-3xl tracking-[0.15em] uppercase">
              PEUREAL.<span className="text-sm italic font-normal">The Label</span>
            </h1>

            {/* Desktop Menu */}
            <ul className="hidden md:flex items-center gap-10">
              <li>
                <Link href="/">Beranda</Link>
              </li>
              <li>
                <Link href="/layanan">Layanan</Link>
              </li>
              <li>
                <Link href="/e-commerce">E-Commerce</Link>
              </li>
              <li>
                <Link href="/kontak">Kontak</Link>
              </li>
            </ul>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-2xl"
              aria-label="Toggle Menu"
            >
              <i className={open ? "ri-close-line" : "ri-menu-3-line"} />
            </button>
          </div>

          {/* Mobile Menu */}
          <ul
            className={`
              md:hidden overflow-hidden transition-all duration-300
              ${open ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"}
              flex flex-col gap-6
            `}
          >
            <li>
              <Link onClick={() => setOpen(false)} href="/">
                Beranda
              </Link>
            </li>
            <li>
              <Link onClick={() => setOpen(false)} href="/layanan">
                Layanan
              </Link>
            </li>
            <li>
              <Link onClick={() => setOpen(false)} href="/e-commerce">
                E-Commerce
              </Link>
            </li>
            <li>
              <Link onClick={() => setOpen(false)} href="/kontak">
                Kontak
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Spacer supaya konten tidak ketutup navbar */}
      <div className="h-16" />
    </>
  );
}
