// app/courses/page.tsx
"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CourseCard from "@/components/CourseCard";
import { GraduationCap, Search } from "lucide-react";

// Аналіз ринку та реальні дані
const coursesData = [
  {
    id: 1,
    title: "Fullstack розробник",
    provider: "GoIT",
    imageUrl: "/fullstack.png", // Лого GoIT
    link: "https://goit.global/ua/fullstack/",
    tags: ["Веб-розробка", "Програмування", "Fullstack"],
    duration: "10 місяців",
  },
  {
    id: 2,
    title: "Project Management в IT",
    provider: "Hillel IT School",
    imageUrl: "/hillel.png", // Лого Hillel
    link: "https://ithillel.ua/courses/project-management",
    tags: ["Менеджмент", "IT"],
    duration: "3 місяці",
  },
  {
    id: 3,
    title: "Трейдинг з нуля до DARKTRADER",
    provider: "Darktrader",
    imageUrl: "/dt.png", // Тематичне фото
    link: "https://dark-trader.com.ua/",
    tags: ["Трейдинг", "Фінанси", "Інвестиції"],
    duration: "Індивідуально",
  },
  {
    id: 4,
    title: "Frontend Pro",
    provider: "Mate academy",
    imageUrl: "/ma.png", // Лого Mate
    link: "https://mate.academy/ua/frontend-react",
    tags: ["Веб-розробка", "Frontend", "Програмування"],
    duration: "4 місяці",
  },
  {
    id: 5,
    title: "Робототехніка Arduino",
    provider: "BIONIC University",
    imageUrl: "/robotics.jpeg", // Тематичне фото
    link: "https://bionic-university.com/", // Прямого посилання немає, веде на головну
    tags: ["Робототехніка", "Інженерія", "Arduino"],
    duration: "3-4 місяці",
  },
  {
    id: 6,
    title: "QA Manual",
    provider: "DAN.IT",
    imageUrl: "/qa.jpg", // Лого DAN.IT
    link: "https://dan-it.com.ua/program/qa-manual/",
    tags: ["Тестування", "QA", "IT"],
    duration: "4 місяці",
  },
];

export default function CoursesPage() {
  // Тут в майбутньому буде логіка фільтрації
  return (
    <>
      <Header />
      <main className="pt-24 bg-brand-light">
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-medium mb-4">
                Навчання та розвиток
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900">
                Маркетплейс Освітніх Курсів
              </h1>
              <p className="mt-4 text-lg text-slate-700 max-w-2xl mx-auto">
                Інвестуйте у своє майбутнє. Опануйте нову IT-професію з
                найкращими школами України.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-16 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-8 p-4 rounded-2xl border bg-white shadow-soft flex items-center">
                <Search className="h-5 w-5 text-slate-400 mr-3" />
                <input
                  type="text"
                  placeholder="Пошук курсів за назвою або технологією..."
                  className="w-full focus:ring-0 border-none placeholder:text-slate-400"
                />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coursesData.map((course) => (
                <Reveal key={course.id}>
                  <CourseCard course={course} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
