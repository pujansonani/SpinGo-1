import React from "react";

export default function Contact() {
  return (
    <section className="section py-14">
      <h2 className="section-title">Contact</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card">
          <div className="text-sm text-gray-600">WhatsApp</div>
          <a className="mt-1 text-brand-600 font-semibold" href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">
            Message us on WhatsApp
          </a>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600">Email</div>
          <a className="mt-1 text-brand-600 font-semibold" href="mailto:hello@spingo.in">hello@spingo.in</a>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600">Phone</div>
          <a className="mt-1 text-brand-600 font-semibold" href="tel:+91XXXXXXXXXX">+91 XXXXX XXXXX</a>
        </div>
      </div>
    </section>
  );
}
