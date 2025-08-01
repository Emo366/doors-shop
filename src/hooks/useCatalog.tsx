import { Product } from "@/data/product";

export const useCatalog = (
  products: Product[],
  sortOption: string,
  priceRange: number[],
  currentPage: number,
  selectedStyle: string
) => {
  const filtered = products.filter((p) => {
    const priceMatch =
      Number.parseInt(p.price.replace(/\s/g, "")) >= priceRange[0] &&
      Number.parseInt(p.price.replace(/\s/g, "")) <= priceRange[1];

    const styleMatch = selectedStyle ? p.style === selectedStyle : true;
    return priceMatch && styleMatch;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sortOption) {
      case "Цене: по возрастанию":
        return Number.parseInt(a.price) - Number.parseInt(b.price);
      case "Цене: по убыванию":
        return Number.parseInt(b.price) - Number.parseInt(a.price);
      case "Новизне":
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const perPage = 8;
  const totalPage = Math.ceil(sorted.length / perPage);
  const visible = sorted.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return { visible, totalPage };
};
