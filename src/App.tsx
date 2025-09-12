import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, AppBar, Toolbar, Typography, Container, Tabs, Tab, Avatar, Chip, Button } from '@mui/material';
import { 
  DataUsage as DataUsageIcon,
  Diamond as DiamondIcon,
  Analytics as AnalyticsIcon,
  History as HistoryIcon,
  Assessment as AssessmentIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

import FileUpload from './components/FileUpload';
import DataPreview from './components/DataPreview';
import QualityAnalysis from './components/QualityAnalysis';
import CleaningInterface from './components/CleaningInterface';
import ResultsDisplay from './components/ResultsDisplay';
import HistoryPage from './pages/HistoryPage';
import StatisticsPage from './pages/StatisticsPage';

import { AppState } from './types';

// La Poste Centrale de Tunisie official color palette
const theme = createTheme({
  palette: {
    primary: {
      main: '#0072D', // Official La Poste blue
      light: '#1A8BFF',
      dark: '#0056B3',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FFD700', // Official La Poste gold
      light: '#FFF176',
      dark: '#F57F17',
      contrastText: '#000000',
    },
    background: {
      default: '#E3F2FD', // Light blue background for better visibility
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2E2E2E',
      secondary: '#666666',
    },
    success: {
      main: '#4CAF50',
      light: '#81C784',
      dark: '#388E3C',
    },
    warning: {
      main: '#FF9800',
      light: '#FFB74D',
      dark: '#F57C00',
    },
    error: {
      main: '#F44336',
      light: '#E57373',
      dark: '#D32F2F',
    },
    info: {
      main: '#2196F3',
      light: '#64B5F6',
      dark: '#1976D2',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          padding: '10px 24px',
        },
        contained: {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
          },
        },
        outlined: {
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          borderRadius: 16,
          '&:hover': {
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
        elevation3: {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        },
      },
    },
  },
});

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'history' | 'statistics'>('home');
  const [appState, setAppState] = useState<AppState>({
    currentPage: 'home',
    fileUpload: {
      file: null,
      isUploading: false,
      uploadProgress: 0,
      error: null,
    },
    data: {
      preview: null,
      analysis: null,
      isAnalyzing: false,
      error: null,
    },
    cleaning: {
      isCleaning: false,
      cleanedData: null,
      cleaningReport: null,
      error: null,
    },
  });

  const handlePageChange = (event: React.SyntheticEvent, newValue: 'home' | 'history' | 'statistics') => {
    setCurrentPage(newValue);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'history':
        return <HistoryPage />;
      case 'statistics':
        return <StatisticsPage />;
      default:
        return (
          <Box>
            {/* La Poste Centrale de Tunisie Data Analysis Section */}
            <Box
              sx={{
                background: 'white',
                borderRadius: 4,
                p: 6,
                mb: 6,
                textAlign: 'center',
                border: '2px solid #0072D',
                boxShadow: '0 10px 30px rgba(0, 114, 45, 0.15)',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 15px 40px rgba(0, 114, 45, 0.2)',
                  transition: 'all 0.3s ease',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4, position: 'relative', zIndex: 1 }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    background: '#0072D',
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 3,
                    boxShadow: '0 4px 15px rgba(0, 114, 45, 0.3)',
                    border: '2px solid #FFD700',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      transition: 'all 0.3s ease',
                    }
                  }}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      backgroundImage: 'url("/images/la-poste-logo.jpg"), url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiByeD0iOCIgZmlsbD0iIzAwNzJEIi8+CjxwYXRoIGQ9Ik0zMCA4TDIyLjUgMTVIMTVWMjJINy41VjMwSDE1VjQ1SDIyLjVWNzBIMzBWNjBINDBWNjBINjBWNjBINjBWNTBINjBWNDBINjBWMzBINjBWMjBINjBWMTVINjBWOFYzMFoiIGZpbGw9IiNGRkQ4MDAiLz4KPGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMTIiIGZpbGw9IiMwMDcyRCIvPgo8c3ZnIHg9IjI2IiB5PSIyNiIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSI+CjxwYXRoIGQ9Ik00IDJMNCA0SDJWNkg0VjRMNCAyWiIgZmlsbD0iI0ZGRDgwMCIvPgo8L3N2Zz4KPC9zdmc+Cg==")',
                      backgroundSize: 'cover, contain',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      borderRadius: 2,
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.3)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  />
                </Box>
                <Box sx={{ textAlign: 'left' }}>
                  <Typography 
                    variant="h2" 
                    sx={{ 
                      color: '#0072D',
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      textShadow: '0 4px 8px rgba(0, 114, 45, 0.1)',
                      mb: 1,
                      '&:hover': {
                        color: '#1A8BFF',
                        transition: 'all 0.4s ease',
                      }
                    }}
                  >
                    Analyse des Données Postales
                  </Typography>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      color: '#FFD700',
                      fontWeight: 600,
                      letterSpacing: '0.01em',
                      '&:hover': {
                        color: '#FFF176',
                        transition: 'all 0.4s ease',
                      }
                    }}
                  >
                    تحليل البيانات البريدية
                  </Typography>
                </Box>
              </Box>
              <Typography 
                variant="h5" 
                color="text.secondary" 
                sx={{ 
                  mb: 6, 
                  maxWidth: 800, 
                  mx: 'auto',
                  fontWeight: 500,
                  letterSpacing: '0.01em',
                  lineHeight: 1.6,
                  opacity: 0.9,
                  '&:hover': {
                    opacity: 1,
                    transition: 'opacity 0.3s ease',
                  }
                }}
              >
                Importez vos données postales pour générer des analyses professionnelles et des rapports détaillés sur les services de La Poste Centrale de Tunisie
              </Typography>
            </Box>

            <FileUpload 
              onFileUploaded={(file) => {
                setAppState(prev => ({
                  ...prev,
                  fileUpload: { ...prev.fileUpload, file }
                }));
              }}
              onAnalysisComplete={(data) => {
                setAppState(prev => ({
                  ...prev,
                  data: {
                    ...prev.data,
                    preview: data.data_preview,
                    analysis: data.analysis,
                    isAnalyzing: false,
                    error: null
                  }
                }));
              }}
            />
            {(appState.data.preview || appState.data.analysis) && (
              <>
                {appState.data.preview && <DataPreview data={appState.data.preview} />}
                <QualityAnalysis analysis={appState.data.analysis} />
                <CleaningInterface 
                  onClean={async (options) => {
                    setAppState(prev => ({
                      ...prev,
                      cleaning: {
                        ...prev.cleaning,
                        isCleaning: true,
                        error: null,
                      }
                    }));

                    try {
                      // Simulate cleaning process
                      await new Promise(resolve => setTimeout(resolve, 2000));
                      
                      // Mock cleaned data (in real app, this would come from API)
                      const cleanedData = {
                        ...appState.data.preview,
                        rows: appState.data.preview?.rows || 0,
                        columns: appState.data.preview?.columns || 0,
                        missing_values: 0, // All missing values cleaned
                        duplicates: 0, // All duplicates removed
                      };

                      const cleaningReport = {
                        original_rows: appState.data.preview?.rows || 0,
                        cleaned_rows: cleanedData.rows,
                        missing_values_removed: appState.data.preview?.missing_values || 0,
                        duplicates_removed: appState.data.preview?.duplicates || 0,
                        cleaning_time: '2.3s',
                        quality_score: 95,
                      };

                      setAppState(prev => ({
                        ...prev,
                        cleaning: {
                          ...prev.cleaning,
                          isCleaning: false,
                          cleanedData,
                          cleaningReport,
                          error: null,
                        }
                      }));
                    } catch (error) {
                      setAppState(prev => ({
                        ...prev,
                        cleaning: {
                          ...prev.cleaning,
                          isCleaning: false,
                          error: 'Erreur lors du nettoyage des données',
                        }
                      }));
                    }
                  }}
                  isCleaning={appState.cleaning.isCleaning}
                  cleaningComplete={!!appState.cleaning.cleanedData}
                />
                {appState.cleaning.cleanedData && (
                  <ResultsDisplay 
                    originalData={appState.data.preview}
                    cleanedData={appState.cleaning.cleanedData}
                    report={appState.cleaning.cleaningReport}
                  />
                )}
              </>
            )}
          </Box>
        );
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default' }}>
        {/* La Poste Centrale de Tunisie Header */}
        <AppBar 
          position="static" 
          elevation={0}
          sx={{ 
            background: 'linear-gradient(135deg, #0072D 0%, #1A8BFF 50%, #0072D 100%)',
            borderBottom: '4px solid #FFD700',
            boxShadow: '0 8px 32px rgba(0, 114, 45, 0.3)',
            position: 'relative',
            minHeight: '80px',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(45deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 215, 0, 0.1) 100%)',
              pointerEvents: 'none',
            }
          }}
        >
          <Toolbar sx={{ py: 2, px: 3, minHeight: '80px !important', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* La Poste Centrale de Tunisie Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  mr: 3,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }
                }}
              >
                {/* Official La Poste Logo with Fallback */}
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    backgroundImage: 'url("/images/la-poste-logo.jpg"), url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiByeD0iMTIiIGZpbGw9IiMwMDcyRCIvPgo8cGF0aCBkPSJNNDAgMTBMMzAgMjBIMjBWMzBIMTBWNDBIMjBWNjBIMzBWNzBINDBWNjBINTBWNjBINjBWNjBINzBWNjBINjBWNTBINjBWNDBINjBWMzBINjBWMjBINjBWMTBINDBaIiBmaWxsPSIjRkZEODAwIi8+CjxjaXJjbGUgY3g9IjQwIiBjeT0iNDAiIHI9IjE1IiBmaWxsPSIjMDA3MkQiLz4KPHN2ZyB4PSIzNSIgeT0iMzUiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgdmlld0JveD0iMCAwIDEwIDEwIiBmaWxsPSJub25lIj4KPHBhdGggZD0iTTUgMkw3IDRIM1Y2SDdWNEw1IDJaIiBmaWxsPSIjRkZEODAwIi8+Cjwvc3ZnPgo8L3N2Zz4K")',
                    backgroundSize: 'cover, contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    borderRadius: 3,
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
                    border: '3px solid #FFD700',
                    position: 'relative',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -2,
                      left: -2,
                      right: -2,
                      bottom: -2,
                      background: 'linear-gradient(45deg, #FFD700, #FFF176, #FFD700)',
                      borderRadius: 3,
                      zIndex: -1,
                    },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: 3,
                      backdropFilter: 'brightness(1.1)',
                    },
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
                      '&::after': {
                        background: 'rgba(255, 255, 255, 0.2)',
                      }
                    },
                    transition: 'all 0.3s ease',
                  }}
                />
              </Box>
              <Box>
                <Typography 
                  variant="h4" 
                  component="div" 
                  sx={{ 
                    fontWeight: 800,
                    color: 'white',
                    lineHeight: 1.2,
                    mb: 0.5,
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
                    letterSpacing: '-0.02em',
                    '&:hover': {
                      color: '#FFD700',
                      transition: 'all 0.3s ease',
                    }
                  }}
                >
                  La Poste Centrale de Tunisie
                </Typography>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: 'rgba(255, 255, 255, 0)',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
                    '&:hover': {
                      color: '#FFD700',
                      transition: 'all 0.3s ease',
                    }
                  }}
                >
                  البريد التونسي
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: 'rgba(255, 255, 255, 0)',
                    fontSize: '0.9rem',
                    fontWeight: 400,
                    mt: 0.5
                  }}
                >
                  Plateforme d'analyse des données postales
            </Typography>
              </Box>
            </Box>

            {/* Navigation Buttons - Boutons de Navigation */}
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
              <Button
                startIcon={<AnalyticsIcon sx={{ fontSize: 18 }} />}
                onClick={() => setCurrentPage('home')}
                sx={{
                  background: currentPage === 'home' 
                    ? 'linear-gradient(135deg, #FFD700 0%, #FFF176 100%)'
                    : 'linear-gradient(135deg, #0072D 0%, #1A8BFF 100%)',
                  color: currentPage === 'home' ? '#0072D' : 'white',
                  fontWeight: 700,
                  px: 3,
                  py: 1.5,
                  height: 42,
                  borderRadius: 3,
                  boxShadow: '0 4px 15px rgba(0, 114, 45, 0.3)',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  position: 'relative',
                  overflow: 'hidden',
                  textTransform: 'none',
                  fontSize: '0.9rem',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                    transition: 'left 0.5s ease',
                  },
                  '& .MuiButton-startIcon': {
                    color: currentPage === 'home' ? '#0072D' : 'white',
                    filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))',
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.05)',
                    boxShadow: '0 12px 30px rgba(0, 114, 45, 0.4)',
                    background: currentPage === 'home'
                      ? 'linear-gradient(135deg, #FFF176 0%, #FFD700 100%)'
                      : 'linear-gradient(135deg, #1A8BFF 0%, #42A5F5 100%)',
                    '&::before': {
                      left: '100%',
                    },
                    '& .MuiButton-startIcon': {
                      transform: 'rotate(360deg) scale(1.2)',
                    },
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                Analyse des Données
              </Button>
              
              <Button
                startIcon={<HistoryIcon sx={{ fontSize: 18 }} />}
                onClick={() => setCurrentPage('history')}
                sx={{
                  background: currentPage === 'history' 
                    ? 'linear-gradient(135deg, #FFD700 0%, #FFF176 100%)'
                    : 'linear-gradient(135deg, #0072D 0%, #1A8BFF 100%)',
                  color: currentPage === 'history' ? '#0072D' : 'white',
                  fontWeight: 700,
                  px: 3,
                  py: 1.5,
                  height: 42,
                  borderRadius: 3,
                  boxShadow: '0 4px 15px rgba(0, 114, 45, 0.3)',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  position: 'relative',
                  overflow: 'hidden',
                  textTransform: 'none',
                  fontSize: '0.9rem',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                    transition: 'left 0.5s ease',
                  },
                  '& .MuiButton-startIcon': {
                    color: currentPage === 'history' ? '#0072D' : 'white',
                    filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))',
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.05)',
                    boxShadow: '0 12px 30px rgba(0, 114, 45, 0.4)',
                    background: currentPage === 'history'
                      ? 'linear-gradient(135deg, #FFF176 0%, #FFD700 100%)'
                      : 'linear-gradient(135deg, #1A8BFF 0%, #42A5F5 100%)',
                    '&::before': {
                      left: '100%',
                    },
                    '& .MuiButton-startIcon': {
                      transform: 'rotate(360deg) scale(1.2)',
                    },
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                Historique
              </Button>
              
              <Button
                startIcon={<AssessmentIcon sx={{ fontSize: 18 }} />}
                onClick={() => setCurrentPage('statistics')}
                sx={{
                  background: currentPage === 'statistics' 
                    ? 'linear-gradient(135deg, #FFD700 0%, #FFF176 100%)'
                    : 'linear-gradient(135deg, #0072D 0%, #1A8BFF 100%)',
                  color: currentPage === 'statistics' ? '#0072D' : 'white',
                  fontWeight: 700,
                  px: 3,
                  py: 1.5,
                  height: 42,
                  borderRadius: 3,
                  boxShadow: '0 4px 15px rgba(0, 114, 45, 0.3)',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  position: 'relative',
                  overflow: 'hidden',
                  textTransform: 'none',
                  fontSize: '0.9rem',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                    transition: 'left 0.5s ease',
                  },
                  '& .MuiButton-startIcon': {
                    color: currentPage === 'statistics' ? '#0072D' : 'white',
                    filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))',
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.05)',
                    boxShadow: '0 12px 30px rgba(0, 114, 45, 0.4)',
                    background: currentPage === 'statistics'
                      ? 'linear-gradient(135deg, #FFF176 0%, #FFD700 100%)'
                      : 'linear-gradient(135deg, #1A8BFF 0%, #42A5F5 100%)',
                    '&::before': {
                      left: '100%',
                    },
                    '& .MuiButton-startIcon': {
                      transform: 'rotate(360deg) scale(1.2)',
                    },
                  },
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                Statistiques
              </Button>
            </Box>
          </Toolbar>
        </AppBar>
        
        {/* Main Content */}
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4, px: { xs: 2, sm: 3 } }}>
          {renderPage()}
        </Container>

        {/* Footer */}
        <Box
          sx={{
            mt: 'auto',
            py: 3,
            px: 2,
            bgcolor: 'grey.100',
            borderTop: '1px solid',
            borderColor: 'grey.200',
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © 2024 DataOps Pro - Plateforme de Qualité des Données | 
            Inspiré par l'excellence de La Poste Tunisienne
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
