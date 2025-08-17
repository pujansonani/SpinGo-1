import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#0b5cff" strokeWidth="2"/>
        <path d="M6 14c3 2 9 2 12 0" stroke="#d3a42e" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <span className="text-lg font-extrabold tracking-wide text-brand-800">SpinGo</span>
    </div>
  );
}

const Nav = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="section flex items-center justify-between py-3">
        <Logo />
        <nav className="flex items-center gap-6 text-sm font-semibold">
          <NavLink to="/" className={({isActive}) => isActive ? "text-brand-600" : "hover:text-brand-600"}>Home</NavLink>
          <NavLink to="/services" className={({isActive}) => isActive ? "text-brand-600" : "hover:text-brand-600"}>Services</NavLink>
          <NavLink to="/pricing" className={({isActive}) => isActive ? "text-brand-600" : "hover:text-brand-600"}>Pricing</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? "text-brand-600" : "hover:text-brand-600"}>About</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? "text-brand-600" : "hover:text-brand-600"}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-brand-800 text-white">
    <div className="section py-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-3">
      <Logo />
      <div>© {new Date().getFullYear()} SpinGo. All rights reserved.</div>
      <div className="opacity-80">Privacy • Terms</div>
    </div>
  </footer>
);

export default function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
      <Footer />
      <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer"
         className="fixed bottom-5 right-5 rounded-full shadow-lg px-4 py-3 bg-green-500 text-white font-bold">
        WhatsApp
      </a>
    </>
  );
}
