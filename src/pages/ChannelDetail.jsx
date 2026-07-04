import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import Loader from "../components/Loader";
import { fetchFromAPI } from "../utils/fetchFromAPI";

const ChannelDetail = () => {
  const { id } = useParams();

  const [channel, setChannel] = useState(null);

  useEffect(() => {
    fetchFromAPI(
      `channels?part=snippet,statistics&id=${id}`
    )
      .then((data) => {
        setChannel(data.items[0]);
      })
      .catch(console.error);
  }, [id]);

  if (!channel) return <Loader />;

  return (
    <Box p={3}>
      <Typography
        variant="h3"
        color="white"
        fontWeight="bold"
      >
        {channel.snippet.title}
      </Typography>

      <Typography color="gray" mt={2}>
        Subscribers:{" "}
        {Number(
          channel.statistics.subscriberCount
        ).toLocaleString()}
      </Typography>

      <Typography color="gray">
        Videos:{" "}
        {Number(
          channel.statistics.videoCount
        ).toLocaleString()}
      </Typography>

      <Typography color="gray">
        Views:{" "}
        {Number(
          channel.statistics.viewCount
        ).toLocaleString()}
      </Typography>

      <Typography
        color="white"
        mt={3}
      >
        {channel.snippet.description}
      </Typography>
    </Box>
  );
};

export default ChannelDetail;