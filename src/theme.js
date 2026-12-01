import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1434CB',
    },
    background: {
      default: '#f5f6fa',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCard: {
      defaultProps: {
        variant: 'outlined',
      },
    },
    MuiAccordion: {
      defaultProps: {
        variant: 'outlined',
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&.MuiTableRow-hover': {
            cursor: 'pointer',
          },
        },
      },
    },
  },
})
