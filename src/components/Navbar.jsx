import { Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

const Navbar = () => {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      p={2}
      sx={{
        position: "sticky",
        top: 0,
        background: "#0f0f0f",
        zIndex: 100,
      }}
    >
      <Link to="/">
        <Typography
          variant="h5"
          sx={{
            color: "#ff0000",
            fontWeight: "bold",
          }}
        >
          YouTube
        </Typography>
      </Link>

      <SearchBar />
    </Stack>
  );
};

export default Navbar;