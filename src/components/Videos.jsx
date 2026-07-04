import { Grid } from "@mui/material";
import VideoCard from "./VideoCard";
import ChannelCard from "./ChannelCard";

const Videos = ({ videos }) => {
  if (!videos?.length) return null;

  return (
    <Grid container spacing={3}>
      {videos.map((item, index) => (
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          lg={3}
          key={index}
        >
          {item.id.videoId && (
            <VideoCard video={item} />
          )}

          {item.id.channelId && (
            <ChannelCard channelDetail={item} />
          )}
        </Grid>
      ))}
    </Grid>
  );
};

export default Videos;