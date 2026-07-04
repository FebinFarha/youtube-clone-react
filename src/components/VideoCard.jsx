import {
  Card,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";

import { Link } from "react-router-dom";

const VideoCard = ({ video }) => {
  if (!video?.id?.videoId) return null;

  return (
    <Card
  sx={{
    width: "100%",
    background: "#181818",
    color: "white",
    borderRadius: 3,
    boxShadow: "none",
    transition: "0.3s",
    "&:hover": {
      transform: "scale(1.03)",
    },
  }}
>
      <Link to={`/video/${video.id.videoId}`}>
       <CardMedia
  component="img"
  image={video.snippet.thumbnails.high.url}
  alt={video.snippet.title}
  height="200"
/>
      </Link>

      <CardContent
        sx={{
          backgroundColor: "#1e1e1e",
          height: "106px",
        }}
      >
        <Link to={`/video/${video.id.videoId}`}>
          <Typography
            variant="subtitle1"
            fontWeight="bold"
            color="#FFF"
          >
            {video.snippet.title.slice(0, 60)}
          </Typography>
        </Link>

        <Link
  to={`/channel/${video.snippet.channelId}`}
  style={{ textDecoration: "none" }}
>
  <Typography variant="subtitle2" color="gray">
    {video.snippet.channelTitle}
  </Typography>
</Link>
      </CardContent>
    </Card>
  );
};

export default VideoCard;