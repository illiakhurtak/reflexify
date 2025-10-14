// app/marketplace/page.tsx
"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import TherapistCard from "@/components/TherapistCard"; // Ми створимо цей компонент на наступному кроці
import { UserCheck, Search, ShieldCheck } from "lucide-react";

// Створимо тимчасові дані для демонстрації
const mockTherapists = [
  {
    id: 1,
    name: "Олена Шевченко",
    specializations: ["ПТСР", "Тривожність", "Депресія"],
    experienceYears: 8,
    price: 1200,
    imageUrl:
      "https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hasMilitaryExperience: true,
  },
  {
    id: 2,
    name: "Андрій Мельник",
    specializations: ["Сімейна терапія", "Стосунки"],
    experienceYears: 12,
    price: 1500,
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hasMilitaryExperience: false,
  },
  {
    id: 3,
    name: "Ірина Ковальчук",
    specializations: ["ПТСР", "Панічні атаки"],
    experienceYears: 6,
    price: 1100,
    imageUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hasMilitaryExperience: true,
  },
  {
    id: 4,
    name: "Сергій Бондаренко",
    specializations: ["Залежності", "Вигорання"],
    experienceYears: 10,
    price: 1350,
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hasMilitaryExperience: false,
  },
  {
    id: 5,
    name: "Наталія Лисенко",
    specializations: ["ПТСР", "Тривожність"],
    experienceYears: 9,
    price: 1400,
    imageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hasMilitaryExperience: true,
  },
  {
    id: 6,
    name: "Володимир Ткаченко",
    specializations: ["Адаптація", "Кар'єрне консультування"],
    experienceYears: 7,
    price: 950,
    imageUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    hasMilitaryExperience: true,
  },
];

export default function MarketplacePage() {
  const [filterMilitaryExp, setFilterMilitaryExp] = useState(false);

  const filteredTherapists = mockTherapists.filter((therapist) => {
    if (filterMilitaryExp) {
      return therapist.hasMilitaryExperience;
    }
    return true;
  });

  return (
    <>
      <Header />
      <main className="pt-24 bg-brand-light">
        {/* Hero Section */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-medium mb-4">
                Маркетплейс
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[color:var(--fg)]">
                Знайдіть свого психотерапевта
              </h1>
              <p className="mt-4 text-lg text-slate-700 max-w-2xl mx-auto">
                Оберіть перевіреного спеціаліста, який допоможе вам на шляху до
                ментального здоров'я та стійкості.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Filters and Therapists Grid */}
        <section className="pb-16 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter Controls */}
            <Reveal>
              <div className="mb-8 p-4 rounded-2xl border bg-white shadow-soft flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:w-auto flex-grow">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Пошук за іменем або спеціалізацією..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="militaryExp"
                    className="flex items-center gap-2 cursor-pointer text-sm font-medium"
                  >
                    <input
                      type="checkbox"
                      id="militaryExp"
                      checked={filterMilitaryExp}
                      onChange={(e) => setFilterMilitaryExp(e.target.checked)}
                      className="h-5 w-5 rounded text-brand-blue focus:ring-brand-blue"
                    />
                    <ShieldCheck className="h-5 w-5 text-green-600" />
                    <span>Тільки з досвідом роботи з військовими</span>
                  </label>
                </div>
              </div>
            </Reveal>

            {/* Therapists Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTherapists.map((therapist) => (
                <Reveal key={therapist.id}>
                  <TherapistCard therapist={therapist} />
                </Reveal>
              ))}
            </div>
            {filteredTherapists.length === 0 && (
              <Reveal>
                <div className="text-center py-12 px-6 bg-white rounded-2xl border">
                  <UserCheck className="h-12 w-12 mx-auto text-slate-400" />
                  <h3 className="mt-4 text-xl font-semibold">
                    Спеціалістів не знайдено
                  </h3>
                  <p className="mt-2 text-slate-600">
                    Спробуйте змінити критерії пошуку.
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
