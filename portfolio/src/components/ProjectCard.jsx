import React from "react";
import { Card, CardContent, Typography, Chip, Stack, Button } from "@mui/material";

const ProjectCard = ({ project }) => (
  <Card sx={{ bgcolor: "background.paper", color: "text.primary" }}>
    <CardContent>
      <Typography variant="h6">{project.title}</Typography>
      <Typography variant="body2" sx={{ color: "text.secondary", mb: 1 }}>
        {project.summary}
      </Typography>
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        {project.tags.map((tag) => (
          <Chip key={tag} label={tag} size="small" />
        ))}
      </Stack>
      <Button href={project.demo} target="_blank" variant="contained" sx={{ mr: 1 }}>
        Demo
      </Button>
      <Button href={project.repo} target="_blank" variant="outlined">
        Code
      </Button>
    </CardContent>
  </Card>
);

export default ProjectCard;
