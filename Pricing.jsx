import React from "react";

export default function Pricing() {
  const blocks = [
    { title: "Sneakers – Basic", price: 299, bullets: ["Dust & deodorize", "Light polish", "1–2 days"] },
    { title: "Sneakers – Deep", price: 499, bullets: ["Deep clean + whitening", "Stain removal", "2–3 days"] },
    { title: "Sneakers – Premium", price: 699, bullets: ["Deep + protection spray", "For hype/lux pairs", "2–3 days"] },
    { title: "Blazer – Standard", price: 399, bullets: ["Wash & press", "Lint removal", "1–2 days"] },
    { title: "Blazer – Dry Clean", price: 599, bullets: ["Gentle dry clean", "For delicates", "2–3 days"] },
    { title: "Blazer – Premium", price: 899, bullets: ["Premium care + steam", "Finish & pack", "2–3 days"] },
  ];
  return (
    <section className="section py-14">
      <h2 className="section-title text-center">Pricing</h2>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blocks.map(b => (
          <div key={b.title} className="card">
            <div className="text-lg font-bold">{b.title}</div>
            <div className="mt-2 text-3xl font-extrabold">₹{b.price}</div>
            <ul className="mt-3 text-gray-700 space-y-1">{b.bullets.map(x => <li key={x}>• {x}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
