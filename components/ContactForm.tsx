"use client";
import React from "react";

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Дякуємо! Повідомлення відправлено (демо).");
  };
  return (
    <form className="mt-6" onSubmit={handleSubmit}>
      <div className="grid sm:grid-cols-2 gap-4">
        <input required className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Ім’я" />
        <input type="email" required className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Email" />
      </div>
      <textarea required className="rounded-xl border border-slate-300 px-3 py-2 mt-4 w-full" rows={4} placeholder="Повідомлення"></textarea>
      <button className="mt-4 rounded-2xl bg-brand-green text-white px-5 py-3 hover:brightness-95">Надіслати</button>
    </form>
  );
}
