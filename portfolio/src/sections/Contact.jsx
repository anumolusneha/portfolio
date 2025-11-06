import React, { useState } from "react";
import { Box, TextField, Button, Snackbar, Typography } from "@mui/material";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [snackbar, setSnackbar] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSnackbar(true);
  };

  return (
    <Box sx={{ py: 5, textAlign: "center" }}>
      <Typography variant="h5" gutterBottom>
        Contact Me
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          maxWidth: 400,
          mx: "auto",
        }}
      >
        <TextField
          label="Name"
          variant="outlined"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <TextField
          label="Email"
          variant="outlined"
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <TextField
          label="Message"
          multiline
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <Button type="submit" variant="contained">
          Send Message
        </Button>
      </Box>
      <Snackbar
        open={snackbar}
        onClose={() => setSnackbar(false)}
        message="Message sent successfully!"
        autoHideDuration={3000}
      />
    </Box>
  );
};

export default Contact;
