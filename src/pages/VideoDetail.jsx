import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import Loader from "../components/Loader";
import { fetchFromAPI } from "../utils/fetchFromAPI";

const VideoDetail = () => {
  const { id } = useParams();

  const [video, setVideo] = useState(null);

  useEffect(() => {
    fetchFromAPI(
      `videos?part=snippet,statistics&id=${id}`
    )
      .then((data) => {
        setVideo(data.items[0]);
      })
      .catch(console.error);
  }, [id]);

  if (!video) return <Loader />;

  return (
    <Box p={2}>
      <iframe
        width="100%"
        height="600"
        src={`https://www.youtube.com/embed/${id}`}
        title={video.snippet.title}
        frameBorder="0"
        allowFullScreen
      />

      <Typography
        variant="h5"
        mt={2}
        color="white"
        fontWeight="bold"
      >
        {video.snippet.title}
      </Typography>

      <Typography
        variant="subtitle1"
        color="gray"
        mt={1}
      >
        {video.snippet.channelTitle}
      </Typography>

      <Typography
        variant="body2"
        color="gray"
      >
        👁 {Number(video.statistics.viewCount).toLocaleString()} views
      </Typography>

      <Typography
        variant="body2"
        color="gray"
      >
        👍 {Number(video.statistics.likeCount).toLocaleString()} likes
      </Typography>
    </Box>
  );
};

export default VideoDetail;