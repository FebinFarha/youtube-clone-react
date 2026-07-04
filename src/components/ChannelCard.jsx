import { Card, CardContent, Typography } from "@mui/material";

const ChannelCard = ({ channelDetail }) => {
  return (
    <Card
      sx={{
        width: "320px",
        background: "#1e1e1e",
        color: "white",
        textAlign: "center",
        borderRadius: 2,
        p: 2,
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight="bold">
          {channelDetail?.snippet?.title}
        </Typography>

        <Typography variant="body2" color="gray">
          {channelDetail?.statistics?.subscriberCount} Subscribers
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ChannelCard;