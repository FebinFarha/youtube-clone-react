import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import Loader from "../components/Loader";
import Videos from "../components/Videos";
import { fetchFromAPI } from "../utils/fetchFromAPI";

const SearchFeed = () => {
  const { searchTerm } = useParams();

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetchFromAPI(
      `search?part=snippet&q=${searchTerm}&maxResults=24&type=video`
    )
      .then((data) => {
        setVideos(data.items || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [searchTerm]);

  return (
    <Box p={2}>
      <Typography
        variant="h4"
        color="white"
        mb={3}
      >
        Search Results for:
        <span style={{ color: "#FC1503" }}>
          {" "}
          {searchTerm}
        </span>
      </Typography>

      {loading ? (
        <Loader />
      ) : (
        <Videos videos={videos} />
      )}
    </Box>
  );
};

export default SearchFeed;