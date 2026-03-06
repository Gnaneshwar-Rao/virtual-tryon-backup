import React from 'react';
import { AppBar, Toolbar, Typography, Container, Button, Box } from '@mui/material';
import CheckroomIcon from '@mui/icons-material/Checkroom';

const Navbar = () => {
  return (
    <AppBar position="static" color="inherit" elevation={1} sx={{ mb: 4, borderBottom: '1px solid #ddd' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <CheckroomIcon sx={{ mr: 2, color: '#4A90E2' }} />
          <Typography
            variant="h6"
            component="a"
            href="/"
            sx={{
              flexGrow: 1,
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 700,
            }}
          >
            Virtual Try-On AI
          </Typography>
          <Box>
            <Button color="inherit">Home</Button>
            <Button color="inherit">About</Button>
            <Button variant="outlined" sx={{ ml: 2 }}>Github</Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;