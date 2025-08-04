import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";

const styles = [
  "Современный",
  "Минимализм",
  "Классический",
  "Лофт",
  "Скандинавский",
  "Все",
];
interface styleP {
  selectedStyle: string;
  setSelectedStyle: (value: string) => void;
}
export default function StyleFilter({
  selectedStyle,
  setSelectedStyle,
}: styleP) {
  const handleChange = (event: SelectChangeEvent) => {
    setSelectedStyle(event.target.value);
  };
  return (
    <FormControl fullWidth>
      <Select
        id="style-multiselect"
        value={selectedStyle}
        onChange={handleChange}
        sx={{
          color: "white",
          ".MuiSvgIcon-root": {
            color: "white", // цвет иконки стрелки
          },
          ".MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--border-color)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--accent-primary)",
          },
        }}
      >
        {styles.map((style) => (
          <MenuItem key={style} value={style}>
            {style}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
