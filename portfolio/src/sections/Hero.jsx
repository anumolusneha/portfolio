import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";

const Hero = () => {
  return (
    <Box
      sx={{
        textAlign: "center",
        py: 10,
      }}
    >
      <Typography variant="h3" fontWeight="bold">
        Hi, I'm Nakul Ojha
      </Typography>
      <Typography variant="h5" sx={{ color: "text.secondary", mt: 2 }}>
        I build beautiful, accessible frontend experiences.
      </Typography>
      <Stack direction="row" justifyContent="center" spacing={2} sx={{ mt: 4 }}>
        <Button variant="contained" href="/cv.pdf">
          View CV
        </Button>
        <Button variant="outlined" href="/contact">
          Contact
        </Button>
      </Stack>
    </Box>
  );
};

export default Hero;
