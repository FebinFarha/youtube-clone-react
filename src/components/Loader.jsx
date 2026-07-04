import { Box, CircularProgress } from "@mui/material";

const Loader = () => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "90vh",
    }}
  >
    <CircularProgress sx={{ color: "#FC1503" }} />
  </Box>
);

export default Loader;