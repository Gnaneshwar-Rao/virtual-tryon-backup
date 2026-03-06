import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#4A90E2', // The classic "Try-On" blue
    },
    background: {
      default: '#f8f9fa', // Light grey background like your repo
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 700,
      color: '#333',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none', // Keeps buttons from being all-caps
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;