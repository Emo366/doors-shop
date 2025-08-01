import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";

interface sortP {
  sortOption: string;
  setSortOption: (value: string) => void;
}

const values = [
  "Популярности",
  "Цене: по возрастанию",
  "Цене: по убыванию",
  "Новизне",
];
export default function ProductSort({ sortOption, setSortOption }: sortP) {
  const handleChange = (event: SelectChangeEvent) => {
    setSortOption(event.target.value);
  };

  return (
    <FormControl sx={{ minWidth: 300 }}>
      <InputLabel id="select-sort" />
      Сортировать пo
      <Select
        labelId="select-sort"
        onChange={handleChange}
        value={sortOption}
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
        {values.map((item, index) => {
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
