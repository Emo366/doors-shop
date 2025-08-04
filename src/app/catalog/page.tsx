"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/product";
import ProductLyst from "@/components/product/productLyst";
import PriceFilter from "@/components/productFiiter/priceFilter";
import { useState } from "react";
import ProductSort from "@/components/productSort/productSort";
import ProductPagination from "@/components/pagination/ProductPagination";
import { useCatalog } from "@/hooks/useCatalog";
import StyleFilter from "@/components/productFiiter/styleFilter";
import MaterialFilter from "@/components/productFiiter/materialFilter";

export default function Catalog() {
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("Цене: по возрастанию");
  const [selectedStyle, setSelectedStyle] = useState("Все");
  const [selectedMaterial, setSelectedMaterial] = useState("Все");

  const { visible, totalPage } = useCatalog(
    products,
    sortOption,
    priceRange,
    currentPage,
    selectedStyle,
    selectedMaterial
  );

  return (
    <div className="flex min-h-screen">
      <aside className="w-80 p-6 space-y-8 bg-[var(--card-background)]/50 sticky top-0 h-screen overflow-y-auto">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
          Фильтры
        </h2>

        <MaterialFilter
          selectedMaterial={selectedMaterial}
          setSelectedMaterial={setSelectedMaterial}
        />

        <PriceFilter priceRange={priceRange} setPriceRange={setPriceRange} />

        <StyleFilter
          selectedStyle={selectedStyle}
          setSelectedStyle={setSelectedStyle}
        />
      </aside>

      <main className="flex-1 p-8">
        <Header />

        <div className="flex justify-between items-center mb-8 mt-8">
          <h1 className="text-4xl font-bold text-[var(--text-primary)]">
            Каталог дверей
          </h1>

          <ProductSort sortOption={sortOption} setSortOption={setSortOption} />
        </div>

        <ProductLyst products={visible} />

        <ProductPagination
          totalPage={totalPage}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
        <Footer />
      </main>
    </div>
  );
}
