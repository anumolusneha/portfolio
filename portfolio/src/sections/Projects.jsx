import React from 'react';
import { Box, Grid, Stack, Chip } from '@mui/material';
import SectionHeader from '../components/SectionHeader';
import projects from '../data/projects';
import ProjectCard from '../components/ProjectCard';

const allTags = Array.from(new Set(projects.flatMap(p => p.tags)));

export default function Projects() {
  const [activeTag, setActiveTag] = React.useState('All');

  const filtered = activeTag === 'All' ? projects : projects.filter(p => p.tags.includes(activeTag));

  return (
    <Box className="section">
      <SectionHeader title="Projects" subtitle="Problem → Approach → Outcome" />
      <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap">
        <Chip label="All" clickable color={activeTag === 'All' ? 'primary' : 'default'} onClick={() => setActiveTag('All')} />
        {allTags.map(t => (
          <Chip
            key={t}
            label={t}
            clickable
            color={activeTag === t ? 'primary' : 'default'}
            onClick={() => setActiveTag(t)}
          />
        ))}
      </Stack>

      <Grid container spacing={2}>
        {filtered.map(p => (
          <Grid item xs={12} md={6} lg={4} key={p.id}>
            <ProjectCard project={p} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
