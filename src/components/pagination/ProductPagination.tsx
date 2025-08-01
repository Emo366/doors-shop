import { Box, Pagination } from "@mui/material";

interface PaginationP {
  currentPage: number;
  totalPage: number;
  onPageChange: (page: number) => void;
}

export default function ProductPagination({
  currentPage,
  totalPage,
  onPageChange,
}: PaginationP) {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
      <Pagination
        count={totalPage}
        page={currentPage}
        onChange={(_, page) => onPageChange(page)}
        sx={{
          "& .MuiPaginationItem-root": {
            color: "var(--text-primary)",
            borderColor: "var(--border-color)",
          },
          "& .Mui-selected": {
            backgroundColor: "var(--accent-primary)",
            color: "#fff",
          },
        }}
      />
    </Box>
  );
}
