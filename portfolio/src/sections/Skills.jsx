import React from "react";
import { Box, Typography, Stack, Chip } from "@mui/material";
import skills from "../data/skills";

const Skills = () => (
  <Box sx={{ py: 5, textAlign: "center" }}>
    <Typography variant="h5" gutterBottom>
      Skills
    </Typography>
    {Object.entries(skills).map(([category, list]) => (
      <Box key={category} sx={{ mt: 2 }}>
        <Typography variant="subtitle1" color="text.secondary">
          {category}
        </Typography>
        <Stack
          direction="row"
          spacing={1}
          justifyContent="center"
          flexWrap="wrap"
          useFlexGap
          sx={{ mt: 1 }}
        >
          {list.map((s) => (
            <Chip key={s} label={s} />
          ))}
        </Stack>
      </Box>
    ))}
  </Box>
);

export default Skills;
