import React from "react";

export default function Home() {
  return (
    <section className="relative bg-gradient-to-br from-brand-800 to-brand-600 text-white">
      <div className="section py-20 sm:py-28 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
          Premium Cleaning for <span className="text-yellow-300">Sneakers</span> & <span className="text-yellow-300">Blazers</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg opacity-90">
          Doorstep pickup • Expert care • Eco-friendly products • Fast delivery
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="/pricing" className="btn-outline">View Pricing</a>
          <a href="/services" className="btn-primary">Book a Pickup</a>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm opacity-90">
          <div>✅ Sole whitening</div>
          <div>✅ Stain removal</div>
          <div>✅ Dry clean for delicates</div>
          <div>✅ Press & finish</div>
        </div>
      </div>
    </section>
  );
}
