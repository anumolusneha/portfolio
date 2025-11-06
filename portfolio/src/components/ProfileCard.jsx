import React from "react";
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Box,
  Chip,
  Button,
  Stack,
} from "@mui/material";
import profile from "../data/profile";

const ProfileCard = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
      }}
    >
      <Card
        sx={{
          width: 320,
          textAlign: "center",
          bgcolor: "background.paper",
          color: "text.primary",
          p: 2,
          borderRadius: 4,
          boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        <Avatar
          src={profile.photo}
          alt={profile.name}
          sx={{
            width: 90,
            height: 90,
            mx: "auto",
            mt: -6,
            border: "3px solid",
            borderColor: "background.paper",
          }}
        />
        <CardContent>
          <Typography variant="h6" fontWeight="bold">
            {profile.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {profile.role}
          </Typography>

          <Typography
            variant="subtitle2"
            sx={{ mt: 2, mb: 1, fontWeight: 600, color: "text.secondary" }}
          >
            Languages & Tools
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            flexWrap="wrap"
            useFlexGap
          >
            {profile.skills.map((skill) => (
              <Chip key={skill} label={skill} size="small" />
            ))}
          </Stack>

          <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 3 }}>
            {profile.socials.map((social) => (
              <Button
                key={social.name}
                variant="contained"
                href={social.link}
                target="_blank"
              >
                {social.name}
              </Button>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProfileCard;