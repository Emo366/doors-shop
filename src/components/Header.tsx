import Link from "next/link";
import { FiSearch, FiUser, FiMenu } from "react-icons/fi";
import { FiDivide } from "react-icons/fi";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--background)]/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[var(--border-color)] py-4">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="flex items-center gap-3 text-[var(--text-primary)]"
            >
              <FiDivide
                className="text-[var(--gradient-from)]"
                size={28}
                strokeWidth={2}
              />
              <span className="text-xl font-bold">Двери.рф</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="./catalog"
                className="hover:text-[var(--gradient-from)] transition-colors duration-300 text-sm font-medium"
              >
                Каталог
              </Link>
              <Link
                href="#advantages"
                className="hover:text-[var(--gradient-from)] transition-colors duration-300 text-sm font-medium"
              >
                Преимущества
              </Link>
              <Link
                href="#about"
                className="hover:text-[var(--gradient-from)] transition-colors duration-300 text-sm font-medium"
              >
                О нас
              </Link>
              <Link
                href="#contacts"
                className="hover:text-[var(--gradient-from)] transition-colors duration-300 text-sm font-medium"
              >
                Контакты
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-[var(--card-background)] transition-colors duration-300">
              <FiSearch size={20} strokeWidth={2} />
            </button>
            <button className="p-2 rounded-full hover:bg-[var(--card-background)] transition-colors duration-300">
              <FiUser size={20} strokeWidth={2} />
            </button>
            <button className="md:hidden p-2 rounded-full hover:bg-[var(--card-background)] transition-colors duration-300">
              <FiMenu size={20} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
