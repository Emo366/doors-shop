import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { FiShield, FiTruck, FiTool, FiMessageCircle } from "react-icons/fi";

export default function Home() {
  return (
    <div className="relative flex size-full min-h-screen flex-col overflow-x-hidden">
      <Header />
      <div className="layout-container flex h-full grow flex-col">
        <main className="flex-grow">
          {/* Hero Section */}
          <section className="relative py-24 md:py-32 text-center flex items-center justify-center">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDwYEjYOFfGKVWEdsp5c4ScU2kaoWH8igV0AF2FucUjKtWkgWHdtUv0avCPkBIdXubIoOCSlxbFbSylCQdXaOD8UnoN0Oxz1sreF4pSRB5mWzTyHkNmVtmP5qGRg1fn0LbQ4NSxycu1VpyFUk022xPRcIQLSk76EUsnREd-25RSrd4HVFuo-YJHpOgL36_OPaRRDm9CMlEmhNOv0x43HlZgNn6nWLNm14JIpIA40LZxc-yb9myfHn2xhCFq_N8pVCfJLhoIIjFE3tF0')",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] to-transparent"></div>
            <div className="relative container mx-auto px-4 z-10">
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">
                Идеальные двери для вашего дома
              </h1>
              <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-8">
                Откройте для себя нашу коллекцию дверей премиум-класса,
                созданных с безупречным качеством и стилем.
              </p>
              <Link
                href="/catalog"
                className="gradient-button text-black font-bold py-3 px-8 rounded-full text-lg hover:shadow-lg hover:shadow-[var(--gradient-to)]/20 transform hover:-translate-y-1 transition-all duration-300 inline-block"
              >
                Перейти в каталог
              </Link>
            </div>
          </section>

          {/* Search Section */}
          <section className="container mx-auto px-4 py-16">
            <div className="bg-[var(--card-background)] p-8 rounded-xl shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
                <div className="lg:col-span-2">
                  <label
                    className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
                    htmlFor="door-type"
                  >
                    Тип двери
                  </label>
                  <select
                    className="w-full bg-[#343a40] border border-[var(--border-color)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--gradient-from)] focus:border-[var(--gradient-from)] transition"
                    id="door-type"
                  >
                    <option>Входные</option>
                    <option>Межкомнатные</option>
                    <option>Раздвижные</option>
                  </select>
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
                    htmlFor="material"
                  >
                    Материал
                  </label>
                  <select
                    className="w-full bg-[#343a40] border border-[var(--border-color)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--gradient-from)] focus:border-[var(--gradient-from)] transition"
                    id="material"
                  >
                    <option>Дерево</option>
                    <option>МДФ</option>
                    <option>Стекло</option>
                    <option>Металл</option>
                  </select>
                </div>
                <div className="w-full">
                  <button className="w-full gradient-button text-black font-bold py-3 px-6 rounded-lg text-base transform hover:-translate-y-0.5 transition-transform duration-300">
                    Найти
                  </button>
                </div>
                <div className="col-span-1 md:col-span-2 lg:col-span-4">
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                    Ценовой диапазон
                  </label>
                  <input
                    className="w-full h-2 bg-[#343a40] rounded-lg appearance-none cursor-pointer accent-[var(--gradient-from)]"
                    max="150000"
                    min="5000"
                    type="range"
                    defaultValue="75000"
                  />
                  <div className="flex justify-between text-xs text-[var(--text-secondary)] mt-2">
                    <span>5 000 ₽</span>
                    <span>150 000 ₽</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Categories Section */}
          <section className="container mx-auto px-4 py-16">
            <h2 className="text-3xl font-bold text-center mb-12">
              Категории товаров
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <Link href="/catalog/entrance" className="group block">
                <div className="relative overflow-hidden rounded-lg">
                  <div className="w-full h-80 relative">
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7-5gVoxfjY2u1yfTXPWAXy1pGb8YOJaFKAV5sepVWrwm1ojOiRr4F8oAhAeNuY1z0tihTZ2fNJw18eXZpjn2yxSIesUDeRFWqgQCd_sGX22UXsuRRX-CL2LNPM8hXKE1U1SGkDiEQqopf3eUPndWttu2_nyn60r0q7yqdgx8frwOQEx4ExDmHpUlY3POgQ8web8QnUcEANZXNjsoHiWoGo0-naKyfCqj_asWZ5DdRbXYlTGBiHpyC9p3_O3PATFjID8-PRsI-ZYT8"
                      alt="Входные двери"
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-bold">Входные двери</h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Надежность и стиль
                    </p>
                  </div>
                </div>
              </Link>
              <Link href="/catalog/interior" className="group block">
                <div className="relative overflow-hidden rounded-lg">
                  <div className="w-full h-80 relative">
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvB60JKLu8gWhzeuCBmJnWKqr5kFZY5PlrxCfhBDX29Xtr5jUq5D7dJnwVCFCDXhMBqny9O415vPaxnj2BWWoYiaoseGKud0RNc9s98bP9_pXYd4ox2ytOceEdhDuNB34SLveuh30liVEfjeu2yumhJr_hcngWCogNjpUEQn1uzvjeATz-qrYERhoqXf3AdT0B0ZJYSe01qlKobaQbgFif0XzXJjVSo6jJd6naGfBVykqFmn008O_BNGpJfJP4YLg7N1XGh3J2DuAF"
                      alt="Межкомнатные двери"
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-bold">Межкомнатные двери</h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Элегантность в деталях
                    </p>
                  </div>
                </div>
              </Link>
              <Link href="/catalog/sliding" className="group block">
                <div className="relative overflow-hidden rounded-lg">
                  <div className="w-full h-80 relative">
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTy6n3XtFokLo838HxdexzpiXFV6K3fVmAiX1TcUxW0yApTkOUjBTivkNO3F-xqSdbAwsenkgWLpnV074rdtPKpRlWJfrPN5tv6fjWsnN7WvVT3GCcXfdUllJ77crFoniE9BWm09xWaEdzaD_amovUJft4cq8bFSoeFUFZ-NZBNeLXvggdDVKrsDubFSSZsn407j-HM7XS1wegnx_O8vbh4aL5v608Xhp09CxsgIfnDLqdqZaW2t5UyYy50ki6I7cA5tN3shC4Q1nw"
                      alt="Раздвижные двери"
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-bold">Раздвижные двери</h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Современное пространство
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </section>

          {/* Popular Products Section */}
          <section className="bg-[var(--card-background)] py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">
                Популярные товары
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    id: 1,
                    name: "Elegant Wooden Entry Door",
                    description: "Crafted from solid oak with a rich finish.",
                    price: "45 000 ₽",
                    image:
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuBbuhCT4_rntcj9oPwtLqcq3IzXkbMXV01c9zFH4KcrhMTerXu_qSBbB1hjMF2dFavkK3Q4_9dsxBdKRdqQlSKwQsQuOB4iGhZwHc12tdovMm69XB96jXMJ0ULv2PZRYKtespSy6iDCgHxU0nTQNIP6G8vhHE9QN7XPzM_B9rGeKcAKIn1cgVMd9_WJFK9VtPFk25Rr1V490AU3_j2JkLxLAqObGRQOPobMYeROYMDSY6AX88CPO273SHtyGKQWXqtthNvhrmYb-HAX",
                  },
                  {
                    id: 2,
                    name: "Contemporary Glass Interior",
                    description:
                      "Features tempered glass panels for natural light.",
                    price: "28 500 ₽",
                    image:
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuDxgEIKuHDlN7CcIs5jCF-UfyHP6LLjj80b9NpH9N4NhcJrquHzPplA7nvfii-6DztzEj8zuMSaPZ-2gTlJbiVt20_oBfs2D32jYDUPNmtxN7v_mrizjLOaCnK-2goqcJziqWQCOWaGO_OjczzbMIZSRjvJBWRbRZ1dSoiCJKQwTSNY6us_I_bGrAiin4O7duT_WUfq9Q5XNXPrkj20ZMmOcfI6KLzHjHQdjzUbXoek3plnt8M6CJ4_Gq7NOT38AL8mMpd5hqD5_YHY",
                  },
                  {
                    id: 3,
                    name: "Sleek Metal Sliding Door",
                    description:
                      "Minimalist design with smooth sliding mechanism.",
                    price: "62 000 ₽",
                    image:
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBoBq60lIINFDR72f_582KR6ObcNA9D2I_lvIRoLMp_NpUHr7sHYgUYSggOOI2WW_MPXDWv-PnJZbDBfib7g0Jo_ul2btd2Xb_ODTgZwgutGuZip4g2hVB21-sWYxvlVKFMLFkZUzL5lMLbwqoaYwU9Uj9nganjfIt8vSmmBdyQTl0wLSEJahwN16A8Cjs4kvdnhyIIrGLHgp3bnFLUWqJEXX5o-0gxXGSTCiWa-U1Mf7ULDwBNKEtbp9F59VxfIy2e5zM7jg3P1Ye",
                  },
                  {
                    id: 4,
                    name: "Classic French Doors",
                    description: "Elegant and timeless, perfect for patios.",
                    price: "55 900 ₽",
                    image:
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBX0YV1laYRqiYW0asngeEVh8k_-acRMmK9Yr5PKIDli_ftzD9uHHUMpvez9oyKKSF0KlhN__-SZQw9TQ1QwzDBD8A0zHelAkCLUoh58tIxdg99HQynUF-I_CFyVx_nPnHpSHwE4szt2lbiibVFwx9QNcf3n3TxskYI96JIJ1pWAfy74xc53SJauPevgBuoD8Q7wpjp6YtdPff3B3RnJHRlx5EME-uI7nGltM-WiN9ccHtIweS-V-WiK2zdt66ILtzsMnWpzlpE5q9",
                  },
                ].map((product) => (
                  <div
                    key={product.id}
                    className="bg-[var(--background)] rounded-lg overflow-hidden shadow-lg group"
                  >
                    <div className="relative w-full h-64">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                      <p className="text-sm text-[var(--text-secondary)] mb-4">
                        {product.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold gradient-text">
                          {product.price}
                        </span>
                        <button className="gradient-button text-black text-xs font-bold py-2 px-4 rounded-full opacity-0 group-hover:opacity-100 transform group-hover:scale-100 scale-95 transition-all duration-300">
                          В корзину
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Advantages Section */}
          <section id="advantages" className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Наши преимущества</h2>
              <p className="text-[var(--text-secondary)] mt-2 max-w-2xl mx-auto">
                Мы стремимся предоставить лучший сервис и продукцию высочайшего
                качества.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <FiShield size={32} />,
                  title: "Гарантия качества",
                  description:
                    "Используем только лучшие материалы и проверенные технологии.",
                },
                {
                  icon: <FiTruck size={32} />,
                  title: "Быстрая доставка",
                  description:
                    "Доставим ваш заказ в кратчайшие сроки по всей стране.",
                },
                {
                  icon: <FiTool size={32} />,
                  title: "Простой монтаж",
                  description:
                    "Наши двери спроектированы для быстрой и легкой установки.",
                },
                {
                  icon: <FiMessageCircle size={32} />,
                  title: "Экспертная поддержка",
                  description:
                    "Наша команда всегда готова помочь вам с выбором и консультацией.",
                },
              ].map((advantage, index) => (
                <div
                  key={index}
                  className="bg-[var(--card-background)] p-8 rounded-lg text-center flex flex-col items-center"
                >
                  <div className="gradient-button p-4 rounded-full mb-4 inline-block">
                    <div className="text-black">{advantage.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {advantage.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
