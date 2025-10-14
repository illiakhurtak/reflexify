// components/TherapistCard.tsx
import Image from "next/image";
import { ShieldCheck, Star } from "lucide-react";

// Визначимо тип для пропсів, щоб код був чистішим
type Therapist = {
  id: number;
  name: string;
  specializations: string[];
  experienceYears: number;
  price: number;
  imageUrl: string;
  hasMilitaryExperience: boolean;
};

interface TherapistCardProps {
  therapist: Therapist;
}

export default function TherapistCard({ therapist }: TherapistCardProps) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-soft h-full flex flex-col">
      <div className="flex-grow">
        <div className="flex items-start gap-4">
          <Image
            src={therapist.imageUrl}
            alt={`Фото ${therapist.name}`}
            width={80}
            height={80}
            className="rounded-full object-cover aspect-square"
          />
          <div className="flex-1">
            <h3 className="font-bold text-lg">{therapist.name}</h3>
            <p className="text-sm text-slate-600">
              Досвід: {therapist.experienceYears} років
            </p>
            {/* Зірочки рейтингу (плейсхолдер) */}
            <div className="flex items-center gap-1 mt-1">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <Star size={16} className="text-slate-300" />
            </div>
          </div>
        </div>

        {/* Тег про досвід роботи з військовими */}
        {therapist.hasMilitaryExperience && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-100 text-green-800 px-3 py-1 text-xs font-medium">
            <ShieldCheck size={14} />
            Досвід роботи з військовими
          </div>
        )}

        <div className="mt-4">
          <p className="text-sm font-semibold mb-2">Спеціалізація:</p>
          <div className="flex flex-wrap gap-2">
            {therapist.specializations.map((spec) => (
              <span
                key={spec}
                className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600">Вартість сесії</p>
          <p className="font-bold text-lg">{therapist.price} грн</p>
        </div>
        <a
          href="#"
          className="inline-flex items-center rounded-xl bg-brand-blue px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-blue/90"
        >
          Переглянути профіль
        </a>
      </div>
    </div>
  );
}
