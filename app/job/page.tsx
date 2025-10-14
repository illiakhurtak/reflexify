"use client";

import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
// Уявімо, що ці компоненти існують у вашому проекті
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import Reveal from "@/components/Reveal";
import { Search, Briefcase, MapPin, DollarSign, Building } from "lucide-react";

// --- Початок мокових даних ---
// Створимо тимчасові дані для демонстрації.
// Я додав 45 різноманітних вакансій для початківців та інтернів.
const mockJobs = [
  // IT
  {
    id: 1,
    title: "Trainee Frontend Developer",
    company: "CodeWave Solutions",
    specialization: "IT",
    salary_min: 400,
    salary_max: 700,
    location: "Київ",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/7c3aed/ffffff?text=CS",
  },
  {
    id: 2,
    title: "Junior QA Engineer",
    company: "BugBusters Inc.",
    specialization: "IT",
    salary_min: 500,
    salary_max: 800,
    location: "Львів",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/db2777/ffffff?text=BB",
  },
  {
    id: 3,
    title: "Intern Python Developer",
    company: "DataSphere AI",
    specialization: "IT",
    salary_min: 450,
    salary_max: 650,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/16a34a/ffffff?text=DA",
  },
  {
    id: 4,
    title: "Junior Java Developer",
    company: "InnovaTech",
    specialization: "IT",
    salary_min: 600,
    salary_max: 900,
    location: "Харків",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/ea580c/ffffff?text=IT",
  },
  {
    id: 5,
    title: "Trainee DevOps Engineer",
    company: "CloudNine",
    specialization: "IT",
    salary_min: 550,
    salary_max: 850,
    location: "Київ",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/0891b2/ffffff?text=CN",
  },
  {
    id: 6,
    title: "Junior C#/.NET Developer",
    company: "SoftServe",
    specialization: "IT",
    salary_min: 600,
    salary_max: 950,
    location: "Львів",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/4f46e5/ffffff?text=SS",
  },
  {
    id: 7,
    title: "Intern Data Analyst",
    company: "AnalyzeMe",
    specialization: "IT",
    salary_min: 500,
    salary_max: 750,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/ca8a04/ffffff?text=AM",
  },
  {
    id: 8,
    title: "Junior Android Developer",
    company: "MobileFirst",
    specialization: "IT",
    salary_min: 550,
    salary_max: 850,
    location: "Дніпро",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/65a30d/ffffff?text=MF",
  },
  {
    id: 9,
    title: "Trainee iOS Developer",
    company: "Apple Pie Code",
    specialization: "IT",
    salary_min: 550,
    salary_max: 850,
    location: "Київ",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/334155/ffffff?text=AP",
  },
  {
    id: 10,
    title: "Junior Business Analyst",
    company: "LogicFlow",
    specialization: "IT",
    salary_min: 500,
    salary_max: 800,
    location: "Львів",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/be185d/ffffff?text=LF",
  },

  // Marketing
  {
    id: 11,
    title: "Junior SMM Manager",
    company: "SocialBees",
    specialization: "Marketing",
    salary_min: 350,
    salary_max: 600,
    location: "Віддалено",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/2563eb/ffffff?text=SB",
  },
  {
    id: 12,
    title: "SEO Specialist Intern",
    company: "TopRank",
    specialization: "Marketing",
    salary_min: 300,
    salary_max: 500,
    location: "Київ",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/f97316/ffffff?text=TR",
  },
  {
    id: 13,
    title: "Trainee Content Manager",
    company: "WordFactory",
    specialization: "Marketing",
    salary_min: 350,
    salary_max: 550,
    location: "Львів",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/10b981/ffffff?text=WF",
  },
  {
    id: 14,
    title: "Junior Email Marketer",
    company: "MailStorm",
    specialization: "Marketing",
    salary_min: 400,
    salary_max: 650,
    location: "Віддалено",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/8b5cf6/ffffff?text=MS",
  },
  {
    id: 15,
    title: "PPC Specialist Intern",
    company: "AdBoost",
    specialization: "Marketing",
    salary_min: 400,
    salary_max: 600,
    location: "Київ",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/ef4444/ffffff?text=AB",
  },
  {
    id: 16,
    title: "Junior PR Manager",
    company: "PublicVoice",
    specialization: "Marketing",
    salary_min: 450,
    salary_max: 700,
    location: "Київ",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/3b82f6/ffffff?text=PV",
  },
  {
    id: 17,
    title: "Trainee Affiliate Manager",
    company: "LinkUp",
    specialization: "Marketing",
    salary_min: 400,
    salary_max: 600,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/f59e0b/ffffff?text=LU",
  },
  {
    id: 18,
    title: "Junior Market Research Analyst",
    company: "DataDive",
    specialization: "Marketing",
    salary_min: 500,
    salary_max: 750,
    location: "Львів",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/14b8a6/ffffff?text=DD",
  },
  {
    id: 19,
    title: "Content Creator Intern",
    company: "Creative Minds",
    specialization: "Marketing",
    salary_min: 300,
    salary_max: 500,
    location: "Одеса",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/a855f7/ffffff?text=CM",
  },
  {
    id: 20,
    title: "Junior Brand Manager",
    company: "BrandBuilders",
    specialization: "Marketing",
    salary_min: 500,
    salary_max: 800,
    location: "Київ",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/ec4899/ffffff?text=BB",
  },

  // Design
  {
    id: 21,
    title: "Trainee UI/UX Designer",
    company: "PixelPerfect",
    specialization: "Design",
    salary_min: 400,
    salary_max: 650,
    location: "Львів",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/d946ef/ffffff?text=PP",
  },
  {
    id: 22,
    title: "Junior Graphic Designer",
    company: "ArtVibe",
    specialization: "Design",
    salary_min: 350,
    salary_max: 600,
    location: "Віддалено",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/0ea5e9/ffffff?text=AV",
  },
  {
    id: 23,
    title: "Intern Product Designer",
    company: "InnovateUX",
    specialization: "Design",
    salary_min: 450,
    salary_max: 700,
    location: "Київ",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/f43f5e/ffffff?text=IU",
  },
  {
    id: 24,
    title: "Junior Motion Designer",
    company: "MotionFlow",
    specialization: "Design",
    salary_min: 500,
    salary_max: 800,
    location: "Віддалено",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/84cc16/ffffff?text=MF",
  },
  {
    id: 25,
    title: "Trainee 2D Artist",
    company: "GameCraft",
    specialization: "Design",
    salary_min: 400,
    salary_max: 600,
    location: "Харків",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/facc15/ffffff?text=GC",
  },
  {
    id: 26,
    title: "Junior Illustrator",
    company: "DrawHouse",
    specialization: "Design",
    salary_min: 350,
    salary_max: 550,
    location: "Львів",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/22c55e/ffffff?text=DH",
  },
  {
    id: 27,
    title: "Web Designer Intern",
    company: "SiteCrafters",
    specialization: "Design",
    salary_min: 350,
    salary_max: 550,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/6366f1/ffffff?text=SC",
  },
  {
    id: 28,
    title: "Junior Brand Designer",
    company: "LogoLabs",
    specialization: "Design",
    salary_min: 450,
    salary_max: 700,
    location: "Київ",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/e11d48/ffffff?text=LL",
  },
  {
    id: 29,
    title: "Trainee 3D Modeler",
    company: "DimensionX",
    specialization: "Design",
    salary_min: 500,
    salary_max: 800,
    location: "Дніпро",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/9333ea/ffffff?text=DX",
  },
  {
    id: 30,
    title: "UX Researcher Intern",
    company: "UserFocus",
    specialization: "Design",
    salary_min: 450,
    salary_max: 650,
    location: "Львів",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/0284c7/ffffff?text=UF",
  },

  // HR & Sales
  {
    id: 31,
    title: "Trainee IT Recruiter",
    company: "HireIT",
    specialization: "HR",
    salary_min: 350,
    salary_max: 550,
    location: "Київ",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/4ade80/ffffff?text=HI",
  },
  {
    id: 32,
    title: "Junior HR Manager",
    company: "PeopleFirst",
    specialization: "HR",
    salary_min: 400,
    salary_max: 650,
    location: "Львів",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/fb923c/ffffff?text=PF",
  },
  {
    id: 33,
    title: "Intern Sales Manager",
    company: "LeadGenius",
    specialization: "Sales",
    salary_min: 300,
    salary_max: 500,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/f87171/ffffff?text=LG",
  },
  {
    id: 34,
    title: "Junior Business Development Manager",
    company: "GrowthHackers",
    specialization: "Sales",
    salary_min: 450,
    salary_max: 700,
    location: "Київ",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/5eead4/ffffff?text=GH",
  },
  {
    id: 35,
    title: "Recruitment Researcher Intern",
    company: "TalentLink",
    specialization: "HR",
    salary_min: 300,
    salary_max: 500,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/9ca3af/ffffff?text=TL",
  },

  // Other
  {
    id: 36,
    title: "Junior Project Manager",
    company: "TaskMasters",
    specialization: "Management",
    salary_min: 500,
    salary_max: 800,
    location: "Київ",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/a78bfa/ffffff?text=TM",
  },
  {
    id: 37,
    title: "Customer Support Trainee",
    company: "HelpDesk Heroes",
    specialization: "Support",
    salary_min: 300,
    salary_max: 500,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/fdba74/ffffff?text=HH",
  },
  {
    id: 38,
    title: "Junior Financial Analyst",
    company: "MoneyMinds",
    specialization: "Finance",
    salary_min: 550,
    salary_max: 850,
    location: "Київ",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/6ee7b7/ffffff?text=MM",
  },
  {
    id: 39,
    title: "Legal Assistant Intern",
    company: "Law & Order",
    specialization: "Legal",
    salary_min: 350,
    salary_max: 550,
    location: "Львів",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/78716c/ffffff?text=LO",
  },
  {
    id: 40,
    title: "Technical Writer Trainee",
    company: "DocuCraft",
    specialization: "Content",
    salary_min: 400,
    salary_max: 600,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/818cf8/ffffff?text=DC",
  },
  {
    id: 41,
    title: "Junior System Administrator",
    company: "ServerKeepers",
    specialization: "IT",
    salary_min: 500,
    salary_max: 750,
    location: "Одеса",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/e879f9/ffffff?text=SK",
  },
  {
    id: 42,
    title: "Trainee Copywriter",
    company: "AdWords",
    specialization: "Marketing",
    salary_min: 300,
    salary_max: 500,
    location: "Віддалено",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/fbbf24/ffffff?text=AW",
  },
  {
    id: 43,
    title: "Junior Office Manager",
    company: "WorkSpace",
    specialization: "HR",
    salary_min: 350,
    salary_max: 550,
    location: "Київ",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/34d399/ffffff?text=WS",
  },
  {
    id: 44,
    title: "Lead Generation Intern",
    company: "SalesForce",
    specialization: "Sales",
    salary_min: 300,
    salary_max: 450,
    location: "Львів",
    type: "Стажування",
    imageUrl: "https://placehold.co/100x100/22d3ee/ffffff?text=SF",
  },
  {
    id: 45,
    title: "Junior Data Scientist",
    company: "AI Core",
    specialization: "IT",
    salary_min: 650,
    salary_max: 1000,
    location: "Віддалено",
    type: "Повна зайнятість",
    imageUrl: "https://placehold.co/100x100/c084fc/ffffff?text=AI",
  },
];

const specializations = [
  "Всі",
  ...new Set(mockJobs.map((job) => job.specialization)),
];
// --- Кінець мокових даних ---

// --- Допоміжні компоненти (замість імпортів) ---

// Простий компонент Reveal для імітації анімації появи
const Reveal = ({ children }) => (
  <div className="animate-fade-in">{children}</div>
);

// Компонент картки вакансії
const JobCard = ({ job }) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-soft-sm hover:shadow-soft-md transition-shadow duration-300 flex flex-col h-full overflow-hidden">
    <div className="p-6">
      <div className="flex items-start gap-4 mb-4">
        <img
          src={job.imageUrl}
          alt={`${job.company} logo`}
          className="h-16 w-16 rounded-lg object-cover"
        />
        <div>
          <span
            className={`inline-block px-2 py-1 text-xs font-semibold rounded-full mb-2 bg-blue-100 text-blue-800`}
          >
            {job.specialization}
          </span>
          <h3 className="text-lg font-bold text-slate-900 leading-tight">
            {job.title}
          </h3>
          <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
            <Building className="h-4 w-4 text-slate-400" />
            {job.company}
          </p>
        </div>
      </div>

      <div className="space-y-2 text-sm text-slate-700">
        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-green-500" />
          <span>
            ${job.salary_min} - ${job.salary_max} / місяць
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-red-500" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Briefcase className="h-4 w-4 text-indigo-500" />
          <span>{job.type}</span>
        </div>
      </div>
    </div>
    <div className="mt-auto p-6 pt-0">
      <button className="w-full bg-brand-blue text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors duration-300">
        Переглянути деталі
      </button>
    </div>
  </div>
);

export default function JobMarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSpec, setActiveSpec] = useState("Всі");

  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      const matchesSpec =
        activeSpec === "Всі" || job.specialization === activeSpec;
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesSpec && matchesSearch;
    });
  }, [searchQuery, activeSpec]);

  return (
    <>
      <Header />
      <main className="pt-24 bg-brand-light">
        {/* Hero Section */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-medium mb-4">
                Кар'єрний центр
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[color:var(--fg)]">
                Знайдіть свою першу роботу
              </h1>
              <p className="mt-4 text-lg text-slate-700 max-w-2xl mx-auto">
                Ознайомтесь з найкращими вакансіями та стажуваннями для старту
                вашої кар'єри в провідних компаніях.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Filters and Jobs Grid */}
        <section className="pb-16 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter Controls */}
            <Reveal>
              <div className="mb-8 p-4 rounded-2xl border bg-white shadow-soft">
                <div className="relative w-full mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Пошук за назвою або компанією..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {specializations.map((spec) => (
                    <button
                      key={spec}
                      onClick={() => setActiveSpec(spec)}
                      className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                        activeSpec === spec
                          ? "bg-brand-blue text-white shadow-md"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Jobs Grid */}
            {filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <Reveal key={job.id}>
                    <JobCard job={job} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal>
                <div className="text-center py-12 px-6 bg-white rounded-2xl border">
                  <Briefcase className="h-12 w-12 mx-auto text-slate-400" />
                  <h3 className="mt-4 text-xl font-semibold">
                    Вакансій не знайдено
                  </h3>
                  <p className="mt-2 text-slate-600">
                    Спробуйте змінити критерії пошуку або обрати іншу категорію.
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
