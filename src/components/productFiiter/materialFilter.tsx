import { materials } from "@/data/product";
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Typography,
} from "@mui/material";

interface materialP {
  selectedMaterial: string;
  setSelectedMaterial: (value: string) => void;
}

export default function MaterialFilter({
  selectedMaterial,
  setSelectedMaterial,
}: materialP) {
  const handleChange = (event: SelectChangeEvent) => {
    setSelectedMaterial(event.target.value);
  };
  return (
    <FormControl fullWidth>
      <InputLabel id="select-sort" />
      Материал
      <Select
        labelId="select-sort"
        onChange={handleChange}
        value={selectedMaterial}
        label="Сортировать по"
        size="small"
        sx={{
          backgroundColor: "var(--input-background)",
          color: "var(--text-primary)",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--border-color)",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--accent-primary)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--accent-primary)",
          },
        }}
      >
        {materials.map((item, index) => {
          return (
            <MenuItem key={index} value={item}>
              {item}
            </MenuItem>
          );
        })}
      </Select>
    </FormControl>
  );
}
