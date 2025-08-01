"use client";

import { Box, Slider, Typography } from "@mui/material";

interface FilterP {
  priceRange: number[];
  setPriceRange: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
}
export default function PriceFilter({
  priceRange,
  setPriceRange,
  min = 0,
  max = 100000,
  step = 1000,
}: FilterP) {

  return (
    <Box>
      <Typography variant="h6">Цена</Typography>
      <Typography sx={{ color: "white" }}>
        ₽ {priceRange[0]} - ₽ {priceRange[1]}
      </Typography>
      <Slider
        value={priceRange}
        onChange={(_, newValue) => setPriceRange(newValue as number[])}
        min={min}
        max={max}
        aria-label="auto"
        step={step}
        aria-labelledby="auto"
        valueLabelFormat={(val: number) => `₽ ${val}`}
        valueLabelDisplay="auto"
        sx={{
          "& .MuiSlider-track": {
            border: "none",
            background: "#ff6b35",
          },
          "& .MuiSlider-rail": {
            opacity: 0.5,
            backgroundColor: "#8a8a8a",
          },
          "& .MuiSlider-thumb": {
            height: 24,
            width: 24,
            backgroundColor: "#fe696a",

            boxShadow: "0 0.125rem 0.5625rem -0.125rem rgba(0,0,0,0.25)",
          },
          "& .MuiSlider-valueLabel": {
            backgroundColor: "transparent",
            top: 50,
          },
        }}
      />
    </Box>
  );
}
