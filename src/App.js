import React, { useState } from 'react';
import { 
  Container, Grid, Box, Button, Typography, 
  CircularProgress, Divider, Alert, ThemeProvider 
} from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import axios from 'axios';

import theme from './theme';
import Navbar from './components/Navbar';
import UploadCard from './components/UploadCard';

function App() {
  const [personImg, setPersonImg] = useState(null);
  const [clothImg, setClothImg] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleTryOn = async () => {
    if (!personImg || !clothImg) {
      setError("Please select both a person image and a garment image.");
      return;
    }

    setError(null);
    setLoading(true);

    // Prepare Multipart Form Data for the Backend
    const formData = new FormData();
    formData.append('person_img', personImg);
    formData.append('cloth_img', clothImg);

    try {
      // API call to your Django/Flask backend
      const response = await axios.post('http://localhost:8000/api/run-tryon/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setResult(response.data.image_url); // Assuming backend returns a URL
    } catch (err) {
      setError("Failed to process image. Ensure your backend server is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 10 }}>
        <Navbar />
        
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', my: 6 }}>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 800 }}>
              AI Virtual Try-On
            </Typography>
            <Typography variant="body1" color="textSecondary" sx={{ fontSize: '1.1rem' }}>
              Upload a photo of yourself and the clothes you want to try. Let the AI do the rest.
            </Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

          <Grid container spacing={4} justifyContent="center">
            {/* Left Side: Person Upload */}
            <Grid item xs={12} md={5}>
              <UploadCard 
                title="1. Person Image" 
                image={personImg} 
                onImageChange={setPersonImg} 
              />
            </Grid>

            {/* Right Side: Cloth Upload */}
            <Grid item xs={12} md={5}>
              <UploadCard 
                title="2. Garment Image" 
                image={clothImg} 
                onImageChange={setClothImg} 
              />
            </Grid>

            {/* Action Button */}
            <Grid item xs={12} sx={{ textAlign: 'center', mt: 4 }}>
              <Button 
                variant="contained" 
                size="large" 
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AutoFixHighIcon />}
                onClick={handleTryOn}
                disabled={loading}
                sx={{ 
                  px: 10, 
                  py: 2, 
                  fontSize: '1.2rem', 
                  borderRadius: '50px',
                  boxShadow: '0px 10px 20px rgba(74, 144, 226, 0.3)'
                }}
              >
                {loading ? "Processing..." : "Generate Try-On"}
              </Button>
            </Grid>
          </Grid>

          {/* Result Section */}
          {result && (
            <Box sx={{ mt: 10, textAlign: 'center' }}>
              <Divider sx={{ mb: 6 }}>
                <Typography variant="h5" sx={{ px: 2, color: '#666' }}>Final Result</Typography>
              </Divider>
              <Box 
                component="img" 
                src={result} 
                alt="Virtual Try On Result" 
                sx={{ 
                  maxWidth: '100%', 
                  height: 'auto', 
                  borderRadius: '20px', 
                  boxShadow: '0px 20px 40px rgba(0,0,0,0.15)',
                  border: '5px solid white'
                }} 
              />
            </Box>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;