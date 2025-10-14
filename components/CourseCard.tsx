// components/CourseCard.tsx

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Типізація для пропсів
interface CourseCardProps {
  course: {
    title: string;
    provider: string;
    imageUrl: string;
    link: string;
    tags: string[];
    duration: string;
  };
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="rounded-2xl border bg-white shadow-soft h-full flex flex-col group overflow-hidden">
      <div className="relative">
        <Image
          src={course.imageUrl}
          alt={`Логотип курсу ${course.title}`}
          width={400}
          height={200}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-black/50 text-white text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm">
          {course.duration}
        </div>
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <p className="text-sm font-semibold text-brand-blue">
          {course.provider}
        </p>
        <h3 className="font-bold text-lg mt-1 flex-grow">{course.title}</h3>
        <div className="flex flex-wrap gap-2 mt-3">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="p-5 pt-0">
        <Link
          href={course.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full rounded-xl bg-brand-green px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-95 transition"
        >
          Детальніше <ArrowUpRight size={16} className="ml-1" />
        </Link>
      </div>
    </div>
  );
}
