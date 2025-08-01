import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function EntranceDoors() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Входные двери</h1>
          <div className="flex items-center text-sm text-[var(--text-secondary)]">
            <Link href="/" className="hover:text-[var(--accent-primary)]">Главная</Link>
            <span className="mx-2">/</span>
            <Link href="/catalog" className="hover:text-[var(--accent-primary)]">Каталог</Link>
            <span className="mx-2">/</span>
            <span>Входные двери</span>
          </div>
        </div>

        <div className="bg-[var(--card-background)] rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Надежность и стиль</h2>
          <p className="text-[var(--text-secondary)]">
            Наши входные двери сочетают в себе высокую прочность и элегантный дизайн. 
            Они обеспечивают надежную защиту вашего дома, сохраняя тепло и защищая от шума. 
            В этом разделе представлены различные модели входных дверей от классических до современных.
          </p>
        </div>

        <div className="text-center py-16">
          <p className="text-xl text-[var(--text-secondary)]">Раздел находится в разработке</p>
          <Link href="/catalog" className="gradient-button inline-block mt-4 text-black font-bold py-2 px-6 rounded-full">
            Вернуться в каталог
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
} 