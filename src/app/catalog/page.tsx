"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { products } from "@/data/product";
import { Box, Pagination } from "@mui/material";
import ProductLyst from "@/components/product/productLyst";
import PriceFilter from "@/components/productFiiter/priceFilter";
import { useState } from "react";
import ProductSort from "@/components/productSort/productSort";
import ProductPagination from "@/components/pagination/ProductPagination";
import { useCatalog } from "@/hooks/useCatalog";
import StyleFilter from "@/components/productFiiter/styleFilter";

export default function Catalog() {
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState("Цене: по возрастанию");
  const [selectedStyle, setSelectedStyle] = useState("Лофт");

  const { visible, totalPage } = useCatalog(
    products,
    sortOption,
    priceRange,
    currentPage,
    selectedStyle
  );

  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Filters */}
      <aside className="w-80 p-6 space-y-8 bg-[var(--card-background)]/50 sticky top-0 h-screen overflow-y-auto">
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
          Фильтры
        </h2>
        {/* Material Filter */}
        <div className="space-y-2">
          <label className="text-base font-medium" htmlFor="material-select">
            Материал
          </label>
          <select
            className="form-select w-full rounded-md border-[var(--border-color)] bg-[var(--input-background)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:ring-[var(--accent-primary)]"
            id="material-select"
          >
            <option>Все</option>
            <option>Дерево</option>
            <option>МДФ</option>
            <option>Сталь</option>
          </select>
        </div>
        {/* Price Filter */}

        <PriceFilter priceRange={priceRange} setPriceRange={setPriceRange} />
        {/* Color Filter */}
        <div className="space-y-2">
          <label className="text-base font-medium" htmlFor="color-select">
            Цвет
          </label>
          <div className="grid grid-cols-5 gap-2">
            <button className="size-8 rounded-full bg-white border-2 border-transparent focus:border-[var(--accent-primary)]"></button>
            <button className="size-8 rounded-full bg-[#f3e5f5] border-2 border-transparent focus:border-[var(--accent-primary)]"></button>
            <button className="size-8 rounded-full bg-[#e1f5fe] border-2 border-transparent focus:border-[var(--accent-primary)]"></button>
            <button className="size-8 rounded-full bg-[#e8f5e9] border-2 border-transparent focus:border-[var(--accent-primary)]"></button>
            <button className="size-8 rounded-full bg-[#fffde7] border-2 border-transparent focus:border-[var(--accent-primary)]"></button>
            <button className="size-8 rounded-full bg-[#795548] border-2 border-transparent focus:border-[var(--accent-primary)]"></button>
            <button className="size-8 rounded-full bg-[#607d8b] border-2 border-transparent focus:border-[var(--accent-primary)]"></button>
            <button className="size-8 rounded-full bg-[#212121] border-2 border-transparent focus:border-[var(--accent-primary)] ring-2 ring-[var(--accent-secondary)]"></button>
          </div>
        </div>
        {/* Style Filter */}
        {/* <div className="space-y-2">
          <label className="text-base font-medium" htmlFor="style-multiselect">
            Стиль
          </label>
          <div className="relative">
            <select
              className="form-multiselect block w-full mt-1 rounded-md border-[var(--border-color)] bg-[var(--input-background)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:ring-[var(--accent-primary)]"
              id="style-multiselect"
              multiple
            >
              <option>Современный</option>
              <option>Классический</option>
              <option>Лофт</option>
              <option>Минимализм</option>
              <option>Хай-тек</option>
            </select>
          </div>
          <p className="text-xs text-gray-400 pt-1">
            Можно выбрать несколько вариантов.
          </p>
        </div> */}
        <StyleFilter
          selectedStyle={selectedStyle}
          setSelectedStyle={setSelectedStyle}
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <Header />

        {/* Catalog Header */}
        <div className="flex justify-between items-center mb-8 mt-8">
          <h1 className="text-4xl font-bold text-[var(--text-primary)]">
            Каталог дверей
          </h1>

          <ProductSort sortOption={sortOption} setSortOption={setSortOption} />
        </div>

        {/* Products Grid */}

        <ProductLyst products={visible} />

        {/* Pagination */}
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
