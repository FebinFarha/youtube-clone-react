import { Stack, Button } from "@mui/material";
import { categories } from "../utils/constants";

const Sidebar = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <Stack
      direction={{
        xs: "row",
        md: "column",
      }}
      sx={{
        overflowY: "auto",
        height: "90vh",
      }}
    >
      {categories.map((category) => (
        <Button
          key={category.name}
          onClick={() =>
            setSelectedCategory(category.name)
          }
          sx={{
            justifyContent: "flex-start",
            color: "white",
            borderRadius: "20px",
            background:
              category.name === selectedCategory
                ? "#FC1503"
                : "transparent",
            mb: 1,
            px: 3,
          }}
        >
          {category.name}
        </Button>
      ))}
    </Stack>
  );
};

export default Sidebar;