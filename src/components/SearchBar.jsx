import { useState } from "react";
import { Paper, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (searchTerm.trim()) {
      navigate(`/search/${searchTerm}`);
      setSearchTerm("");
    }
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        borderRadius: "25px",
        border: "1px solid #3d3d3d",
        pl: 2,
        display: "flex",
        alignItems: "center",
        width: {
          xs: "250px",
          sm: "400px",
        },
        background: "#121212",
      }}
    >
      <input
        className="search-bar"
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          background: "transparent",
          color: "white",
          fontSize: "16px",
        }}
      />

      <IconButton type="submit">
        <SearchIcon sx={{ color: "white" }} />
      </IconButton>
    </Paper>
  );
};

export default SearchBar;