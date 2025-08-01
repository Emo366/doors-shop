import { Card, Box, CardContent, Typography } from "@mui/material";
import Image from "next/image";
import { Product } from "@/data/product";

type Props = {
  product: Product;
};

export default function productCard({ product }: Props) {
  return (
    <Card
      sx={{
        backgroundColor: "var(--card-background)",
        borderRadius: "0.5rem", // rounded-lg ≈ 8px
        overflow: "hidden",
        boxShadow: 6, // shadow-lg в MUI — это примерно уровень 6
        position: "relative", // если ты используешь ::hover эффекты — может понадобиться
      }}
    >
      <Box sx={{ position: "relative", height: 380 }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: "cover" }}
        />
      </Box>

      <CardContent
        sx={{
          p: 4,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "start",
          width: "100%",
        }}
      >
        <Typography
          variant="h3"
          component="div"
          sx={{
            fontSize: "1.125rem", // text-lg ≈ 18px
            fontWeight: 600, // font-semibold
            color: "var(--text-primary)",
          }}
        >
          {product.name}
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            fontSize: "1.25rem", // text-xl ≈ 20px
            fontWeight: "bold", // font-bold
            color: "var(--accent-secondary)",
            mt: 2, // mt-2 = theme.spacing(2) = 16px (по умолчанию)
          }}
          color="secondary"
        >
          {product.price}
        </Typography>
      </CardContent>
    </Card>
  );
}
