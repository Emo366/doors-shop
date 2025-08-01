import { Product } from "@/data/product";
import { Box, Grid } from "@mui/material";
import ProductCard from "./productCard";

type Props = {
  products: Product[];
};

export default function ProductLyst({ products }: Props) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(1, 1fr)", // mobile
          md: "repeat(2, 1fr)", // ≥768px
          lg: "repeat(3, 1fr)", // ≥1024px
          xl: "repeat(4, 1fr)", // ≥1280px
        },
        gap: 4, // эквивалент gap-8 (т.к. theme.spacing(4) = 32px)
      }}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Box>
  );
}
