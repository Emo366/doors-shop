import Link from "next/link";
import { FiDivide } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-[var(--card-background)]">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-6 md:mb-0">
            <FiDivide className="text-[var(--gradient-from)]" size={24} strokeWidth={2} />
            <span className="text-lg font-bold">Двери.рф</span>
          </div>
          <div className="flex gap-6 items-center text-sm text-[var(--text-secondary)]">
            <Link href="/privacy" className="hover:text-white transition-colors duration-300">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors duration-300">
              Условия использования
            </Link>
            <Link href="/contacts" className="hover:text-white transition-colors duration-300">
              Контакты
            </Link>
          </div>
        </div>
        <div className="border-t border-[var(--border-color)] mt-8 pt-6 text-center text-xs text-[var(--text-secondary)]">
          <p>© 2024 Двери.рф. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
} 