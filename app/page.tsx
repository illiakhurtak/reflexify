"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FeatureCard from "@/components/FeatureCard";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import Image from "next/image";
import {
  Compass,
  User,
  GraduationCap,
  Briefcase,
  Bot,
  Newspaper,
  Shield,
  HeartHandshake, // Нова іконка для підтримки родин
} from "lucide-react";

// 1. Створюємо масив з даними для всіх карток.
// Це робить код чистішим і легшим для редагування.
const features = [
  {
    title: "Знайти психотерапевта",
    desc: "Каталог спеціалістів з досвідом роботи з військовими.",
    icon: <User className="h-6 w-6" />,
    color: "blue",
    href: "/marketplace", // <-- Посилання на маркетплейс
  },
  {
    title: "Освітні курси",
    desc: "Програми перекваліфікації та підвищення навичок.",
    icon: <GraduationCap className="h-6 w-6" />,
    color: "blue",
    href: "/courses",
  },
  {
    title: "Кар'єрний центр",
    desc: "Вакансії від перевірених та дружніх до ветеранів компаній.",
    icon: <Briefcase className="h-6 w-6" />,
    color: "blue",
    href: "/job",
  },
  {
    title: "Кризова підтримка 24/7",
    desc: "Миттєва допомога через чат у критичних ситуаціях.",
    icon: <Bot className="h-6 w-6" />,
    color: "green",
  },
  {
    title: "Спільнота та новини",
    desc: "Безпечний простір для спілкування та стрічка оновлень.",
    icon: <Newspaper className="h-6 w-6" />,
    color: "green",
  },
  {
    title: "Підтримка родин",
    desc: "Ресурси та консультації для найближчих людей наших героїв.",
    icon: <HeartHandshake className="h-6 w-6" />,
    color: "green",
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="bg-gradient-to-b from-white to-brand-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="flex flex-col items-start">
                <span className="inline-flex items-center gap-2 rounded-full bg-green-100 text-green-800 px-3 py-1 text-xs font-medium mb-4">
                  Платформа підтримки ветеранів та військовослужбовців
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900">
                  Reflexify — ваш надійний навігатор у цивільному житті
                </h1>
                <p className="mt-4 text-lg text-slate-700 max-w-xl">
                  Знайдіть свого психотерапевта, освітні курси та роботу.
                  Отримайте миттєву підтримку та залишайтесь на зв’язку зі
                  спільнотою.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/marketplace"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-white font-semibold shadow-lg hover:brightness-95 transition"
                  >
                    <Compass size={18} /> Перейти до пошуку
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold border border-slate-300 shadow-sm hover:bg-slate-50 transition"
                  >
                    Зв’язатися
                  </a>
                </div>
                <div className="mt-6 flex items-center gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Shield size={16} /> Анонімність і безпека
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={16} /> Перевірені спеціалісти
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="relative flex items-center justify-center">
                <div className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-sm p-4 shadow-soft">
                  <Image
                    src="/laptop_and_phone.png"
                    alt="Reflexify на MacBook Pro"
                    width={660}
                    height={500}
                    className="w-full h-auto animate-float"
                    priority
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="text-3xl font-bold text-center">
                Всебічна підтримка на єдиній платформі
              </h2>
            </Reveal>
            <p className="text-center text-slate-600 mt-2 max-w-3xl mx-auto">
              Reflexify поєднує ключові сервіси для вашої успішної адаптації та
              добробуту.
            </p>
            {/* 2. Використовуємо .map() для рендерингу карток. */}
            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Reveal key={feature.title}>
                  <FeatureCard
                    title={feature.title}
                    desc={feature.desc}
                    icon={feature.icon}
                    color={feature.color}
                    href={feature.href}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="py-16 lg:py-24 bg-white border-y">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="text-3xl font-bold text-center">Як це працює</h2>
            </Reveal>
            <div className="mt-10 grid md:grid-cols-3 gap-6 text-center">
              {[
                {
                  step: 1,
                  title: "Оберіть напрям",
                  text: "Психологічна допомога, навчання, кар'єра чи підтримка спільноти.",
                },
                {
                  step: 2,
                  title: "Знайдіть спеціаліста",
                  text: "Використовуйте зручні фільтри для пошуку ідеального фахівця або курсу.",
                },
                {
                  step: 3,
                  title: "Отримайте підтримку",
                  text: "Проходьте консультації, навчайтесь та спілкуйтесь у безпечному середовищі.",
                },
              ].map(({ step, title, text }) => (
                <Reveal key={step}>
                  <div className="rounded-2xl border p-6 bg-white">
                    <div className="flex items-center justify-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue text-xl font-semibold">
                        {step}
                      </span>
                    </div>
                    <h3 className="font-semibold mt-4">{title}</h3>
                    <p className="text-sm text-slate-600 mt-2">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* News - Placeholder */}
        <section id="news" className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="text-3xl font-bold text-center">
                Оновлення та новини
              </h2>
            </Reveal>
            <p className="text-center text-slate-600 mt-2">
              Незабаром тут з'являться статті та оновлення платформи.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 lg:py-24 bg-brand-light">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border bg-white p-8 shadow-soft">
              <Reveal>
                <h2 className="text-3xl font-bold">Зв’яжіться з нами</h2>
              </Reveal>
              <p className="text-slate-600 mt-2">
                Маєте пропозиції щодо партнерства, волонтерства або медіа?
                Напишіть нам.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
