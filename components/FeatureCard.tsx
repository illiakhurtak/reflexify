// components/FeatureCard.tsx
import { ReactNode } from "react";
import Link from "next/link";

// Створюємо об'єкт зі стилями.
// Це правильний підхід, щоб Tailwind JIT компілятор "бачив" повні імена класів.
const colorStyles = {
  blue: {
    border: "border-brand-blue/30",
    background: "hover:bg-brand-blue/5",
    iconContainer: "bg-blue-100 text-blue-600",
  },
  green: {
    border: "border-brand-green/30",
    background: "hover:bg-brand-green/5",
    iconContainer: "bg-green-100 text-green-800",
  },
};

// Визначаємо пропси для компонента
interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  desc: string;
  color?: keyof typeof colorStyles; // Тепер колір може бути будь-яким ключем з об'єкта colorStyles
  href?: string; // Необов'язковий пропс для посилання
}

export default function FeatureCard({
  icon,
  title,
  desc,
  color = "blue",
  href,
}: FeatureCardProps) {
  // Вибираємо потрібний набір стилів на основі пропсу color
  const styles = colorStyles[color];

  // Визначаємо вміст картки один раз, щоб не дублювати код
  const cardContent = (
    <div
      className={`rounded-2xl border ${styles.border} ${styles.background} p-6 bg-white transition-all duration-300 h-full`}
    >
      <div
        className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${styles.iconContainer}`}
      >
        {icon}
      </div>
      <h3 className="font-semibold mt-4 text-slate-800">{title}</h3>
      <p className="text-sm text-slate-600 mt-1">{desc}</p>
    </div>
  );

  // Якщо пропс href передано, огортаємо картку в компонент Link
  if (href) {
    return (
      <Link href={href} className="block h-full group">
        <div className="group-hover:scale-105 group-hover:shadow-lg transition-transform duration-300 h-full">
          {cardContent}
        </div>
      </Link>
    );
  }

  // В іншому випадку повертаємо звичайний div
  return cardContent;
}
