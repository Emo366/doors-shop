import { Product } from "@/data/product";

export const useCatalog = (
  products: Product[],
  sortOption: string,
  priceRange: number[],
  currentPage: number,
  selectedStyle: string,
  selectedMaterial: string
) => {
  const filtered = products.filter((p) => {
    const priceMatch =
      Number.parseInt(p.price.replace(/\s/g, "")) >= priceRange[0] &&
      Number.parseInt(p.price.replace(/\s/g, "")) <= priceRange[1];

    let styleMatch;
    if (selectedStyle === "Все") {
      styleMatch = true;
    } else if (selectedMaterial === "") {
      styleMatch = true;
    } else if (selectedStyle === p.style) {
      styleMatch = true;
    }
    let materialMatch;

    if (selectedMaterial === "Все") {
      materialMatch = true;
      console.log(selectedMaterial);
    } else if (selectedMaterial === "") {
      materialMatch = true;
    } else if (selectedMaterial === p.material) {
      materialMatch = true;
    }

    return priceMatch && styleMatch && materialMatch;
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
