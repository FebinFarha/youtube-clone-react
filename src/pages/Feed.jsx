import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

import Sidebar from "../components/Sidebar";
import Videos from "../components/Videos";
import Loader from "../components/Loader";
import { fetchFromAPI } from "../utils/fetchFromAPI";

const Feed = () => {
  const [selectedCategory, setSelectedCategory] = useState("New");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetchFromAPI(
      `search?part=snippet&q=${selectedCategory}&maxResults=24&type=video`
    )
      .then((data) => {
        setVideos(data.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [selectedCategory]);

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Box
        sx={{
          height: { sx: "auto", md: "92vh" },
          borderRight: "1px solid #3d3d3d",
          px: { xs: 0, md: 2 },
        }}
      >
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </Box>

      {/* Videos */}
      <Box
        p={2}
        sx={{
          overflowY: "auto",
          height: "90vh",
          flex: 2,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={3}
          color="white"
        >
          {selectedCategory}
          <span style={{ color: "#FC1503" }}>
            {" "}
            Videos
          </span>
        </Typography>

        {loading ? (
          <Loader />
        ) : (
          <Videos videos={videos} />
        )}
      </Box>
    </Box>
  );
};

export default Feed;