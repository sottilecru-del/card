'use client';

import Link from 'next/link';
import { useState } from 'react';

const navItems = ['Home', 'Products', 'Services', 'Bids', 'L1 Purchase', 'RA', 'Learning'];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="border-b border-slate-200 bg-[#f4f6fa] text-[11px] text-slate-700">
        <div className="container-x flex min-h-8 flex-wrap items-center justify-between gap-2 py-1">
          <p className="font-medium">A- A A+ | Screen Reader Access</p>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-gemBlue">Skip to main content</a>
            <span className="h-3 w-px bg-slate-300" />
            <a href="#" className="hover:text-gemBlue">हिंदी</a>
          </div>
        </div>
      </div>

      <div className="container-x flex min-h-[82px] items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-content-center rounded-full bg-[#153a7b] text-sm font-bold text-white">GeM</div>
          <div>
            <p className="text-[22px] font-extrabold leading-none text-[#153a7b]">GeM</p>
            <p className="text-[11px] font-medium text-slate-500">Government e-Marketplace</p>
          </div>
        </Link>

        <div className="hidden items-center gap-3 xl:flex">
          <button className="rounded border border-[#153a7b] px-4 py-2 text-xs font-bold text-[#153a7b] transition hover:bg-[#153a7b] hover:text-white">Seller</button>
          <button className="rounded border border-[#153a7b] px-4 py-2 text-xs font-bold text-[#153a7b] transition hover:bg-[#153a7b] hover:text-white">Buyer</button>
          <button className="rounded bg-[#f58220] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#d96f17]">Marketplace</button>
        </div>

        <button
          aria-label="Open navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-300 xl:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="text-xl">☰</span>
        </button>
      </div>

      <div className="hidden bg-[#153a7b] xl:block">
        <div className="container-x flex min-h-[46px] items-center gap-8 text-sm font-semibold text-white">
          {navItems.map((item) => (
            <a key={item} href="#" className="transition hover:text-[#ffd27e]">
              {item}
            </a>
          ))}
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white xl:hidden">
          <div className="container-x py-4">
            <nav className="grid gap-3">
              {navItems.map((item) => (
                <a key={item} href="#" className="rounded border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700">
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
