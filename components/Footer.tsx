export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img src="/logo.png" className="h-7 w-7" alt="Reflexify"/>
            <span className="font-semibold">Reflexify</span>
          </div>
          <p className="text-sm text-slate-600">Підтримка ветеранів: психотерапія, освіта, робота, спільнота.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Продукт</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#features" className="hover:text-brand-blue">Можливості</a></li>
            <li><a href="#how" className="hover:text-brand-blue">Як це працює</a></li>
            <li><a href="#news" className="hover:text-brand-blue">Оновлення</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Компанія</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#contact" className="hover:text-brand-blue">Контакти</a></li>
            <li><a href="#faq" className="hover:text-brand-blue">FAQ</a></li>
          </ul>
        </div>
        <div id="waitlist">
          <h4 className="font-semibold mb-3">Приєднатись</h4>
          <form onSubmit={(e)=>{e.preventDefault(); alert("Дякуємо! Додали до списку очікування.");}}>
            <input type="email" required placeholder="Ваш email" className="w-full rounded-xl border border-slate-300 px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-brand-blue/30"/>
            <button className="w-full rounded-xl bg-brand-green text-white px-4 py-2 shadow hover:brightness-95">Join waitlist</button>
          </form>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 pb-6">© 2025 Reflexify. All rights reserved.</div>
    </footer>
  );
}
