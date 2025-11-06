import React from 'react';
import { Grid, Box, Typography, Avatar, List, ListItem, ListItemText } from '@mui/material';
import SectionHeader from '../components/SectionHeader';

export default function About() {
  return (
    <Box className="section">
      <SectionHeader title="About" subtitle="Short bio, interests, and quick facts." />
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Avatar alt="Anu" src="/avatar.jpg" sx={{ width: 160, height: 160 }} />
        </Grid>
        <Grid item xs={12} md={8}>
          <Typography paragraph>
            I'm a student and frontend developer focused on building performant, accessible user interfaces using React and Material UI. I enjoy translating designs into interactive interfaces and optimizing for real users.
          </Typography>
          <List>
            <ListItem>
              <ListItemText primary="Location" secondary="Bengaluru, India" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Availability" secondary="Open to internships & freelance" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Languages" secondary="English, Telugu, Hindi" />
            </ListItem>
          </List>
        </Grid>
      </Grid>
    </Box>
  );
}
