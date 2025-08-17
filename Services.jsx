import React, { useMemo, useState } from "react";

const WA_NUMBER = "91XXXXXXXXXX"; // replace with your WhatsApp number

const encode = (s) => encodeURIComponent(s);
function whatsappLink(form) {
  const lines = [
    "🧼 SpinGo – Booking Request",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Address: ${form.address}`,
    `Service: ${form.service}`,
    `Sneaker Tier: ${form.sneakerTier || "-"}`,
    `Blazer Tier: ${form.blazerTier || "-"}`,
    `Pickup: ${form.date} ${form.time}`,
    `Notes: ${form.notes || "-"}`,
  ];
  return `https://wa.me/${WA_NUMBER}?text=${encode(lines.join("\n"))}`;
}

export default function Services() {
  const [form, setForm] = useState({
    name: "", phone: "", address: "",
    service: "Sneakers",
    sneakerTier: "Deep", blazerTier: "Dry Clean",
    date: "", time: "",
    notes: ""
  });

  const valid = useMemo(() => {
    const required = ["name","phone","address","service","date","time"];
    return required.every(k => String(form[k]).trim().length > 0);
  }, [form]);

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <section className="section py-14">
      <h2 className="section-title text-center">Book Sneakers & Blazer Cleaning</h2>
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="text-xl font-bold">Services</h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <div className="font-semibold">Sneaker Cleaning</div>
              <ul className="mt-2 text-gray-700 text-sm space-y-1">
                <li>• Basic – Dust & deodorize</li>
                <li>• Deep – Deep clean + whitening</li>
                <li>• Premium – Stain removal + protection</li>
              </ul>
            </div>
            <div className="border rounded-lg p-4">
              <div className="font-semibold">Blazer Cleaning</div>
              <ul className="mt-2 text-gray-700 text-sm space-y-1">
                <li>• Standard – Wash & press</li>
                <li>• Dry Clean – For delicates</li>
                <li>• Premium – Steam + lint removal</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold">Book a Pickup</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <input className="border rounded-md px-4 py-3" name="name" placeholder="Full Name" value={form.name} onChange={onChange}/>
            <input className="border rounded-md px-4 py-3" name="phone" placeholder="Phone" value={form.phone} onChange={onChange}/>
            <input className="border rounded-md px-4 py-3 sm:col-span-2" name="address" placeholder="Pickup Address" value={form.address} onChange={onChange}/>
            <select className="border rounded-md px-4 py-3" name="service" value={form.service} onChange={onChange}>
              <option>Sneakers</option>
              <option>Blazer</option>
              <option>Both</option>
            </select>
            {["Sneakers","Both"].includes(form.service) && (
              <select className="border rounded-md px-4 py-3" name="sneakerTier" value={form.sneakerTier} onChange={onChange}>
                <option>Basic</option><option>Deep</option><option>Premium</option>
              </select>
            )}
            {["Blazer","Both"].includes(form.service) && (
              <select className="border rounded-md px-4 py-3" name="blazerTier" value={form.blazerTier} onChange={onChange}>
                <option>Standard</option><option>Dry Clean</option><option>Premium</option>
              </select>
            )}
            <input className="border rounded-md px-4 py-3" type="date" name="date" value={form.date} onChange={onChange}/>
            <input className="border rounded-md px-4 py-3" type="time" name="time" value={form.time} onChange={onChange}/>
            <textarea className="border rounded-md px-4 py-3 sm:col-span-2" rows="3" name="notes" placeholder="Any stains, fabric notes, gate instructions, etc." value={form.notes} onChange={onChange}/>
          </div>
          <div className="mt-4">
            <a
              href={valid ? whatsappLink(form) : "#"}
              target="_blank" rel="noreferrer"
              className={`btn-primary ${!valid ? "pointer-events-none opacity-60" : ""}`}
            >
              Confirm via WhatsApp
            </a>
            {WA_NUMBER.includes("X") && (
              <p className="mt-3 text-sm text-red-600">
                ⚠️ Update your WhatsApp number in Services.jsx (WA_NUMBER).
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
