import React from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';

const UploadCard = ({ title, image, onImageChange }) => {
  return (
    <Paper 
      elevation={0} 
      sx={{ 
        p: 3, 
        border: '2px dashed #4A90E2', 
        borderRadius: '15px', 
        textAlign: 'center',
        bgcolor: '#fff',
        minHeight: '300px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        {title}
      </Typography>

      {image ? (
        <Box sx={{ width: '100%', mb: 2 }}>
          <img 
            src={URL.createObjectURL(image)} 
            alt="Preview" 
            style={{ maxWidth: '100%', maxHeight: '250px', borderRadius: '10px' }} 
          />
        </Box>
      ) : (
        <AddPhotoAlternateIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
      )}

      <Button variant="contained" component="label" size="small">
        {image ? 'Change Image' : 'Select Image'}
        <input type="file" hidden accept="image/*" onChange={(e) => onImageChange(e.target.files[0])} />
      </Button>
    </Paper>
  );
};

export default UploadCard;