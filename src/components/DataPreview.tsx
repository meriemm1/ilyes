import React from 'react';
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Chip,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import {
  TableChart as TableChartIcon,
  Info as InfoIcon,
} from '@mui/icons-material';

interface DataPreviewProps {
  data: {
    rows: number;
    columns: number;
    column_names: string[];
    column_types: { [key: string]: string };
    missing_values: number;
    duplicates: number;
    preview: any[];
    sample_data: any[];
  };
}

const DataPreview: React.FC<DataPreviewProps> = ({ data }) => {
  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'int64':
      case 'int32':
        return 'primary';
      case 'float64':
      case 'float32':
        return 'secondary';
      case 'object':
      case 'string':
        return 'success';
      case 'bool':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <Paper 
      elevation={0} 
      sx={{ 
        p: 6, 
        mb: 6,
        background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 50%, #ffffff 100%)',
        border: '2px solid #0072D',
        borderRadius: 4,
        boxShadow: '0 20px 60px rgba(0, 114, 45, 0.15)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(45deg, rgba(0, 114, 45, 0.02) 0%, rgba(255, 215, 0, 0.02) 50%, rgba(0, 114, 45, 0.02) 100%)',
          pointerEvents: 'none',
        },
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 30px 80px rgba(0, 114, 45, 0.2)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #0072D 0%, #1A8BFF 50%, #0072D 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mr: 3,
            position: 'relative',
            boxShadow: '0 12px 30px rgba(0, 114, 45, 0.4)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -2,
              left: -2,
              right: -2,
              bottom: -2,
              background: 'linear-gradient(45deg, #0072D, #1A8BFF, #0072D)',
              borderRadius: 2,
              zIndex: -1,
              animation: 'rotate 4s linear infinite',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)',
              borderRadius: 2,
            },
            '&:hover': {
              transform: 'scale(1.1) rotate(5deg)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }
          }}
        >
          <TableChartIcon sx={{ color: 'white', fontSize: 32, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }} />
        </Box>
        <Box>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 800,
              color: '#0072D', // Bleu La Poste visible par défaut
              letterSpacing: '-0.02em',
              mb: 1,
              textShadow: '0 2px 4px rgba(0, 114, 45, 0.1)',
              '&:hover': {
                color: '#1A8BFF', // Bleu La Poste plus clair au survol
                textShadow: '0 4px 8px rgba(0, 114, 45, 0.2)',
                transition: 'all 0.3s ease',
              }
            }}
          >
            Aperçu des Données
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary"
            sx={{
              fontWeight: 500,
              letterSpacing: '0.01em',
              opacity: 0.9, // Plus visible par défaut
              color: '#424242', // Couleur plus foncée
              '&:hover': {
                opacity: 1,
                color: '#212121', // Encore plus foncé au survol
                transition: 'all 0.3s ease',
              }
            }}
          >
            Analyse détaillée de la structure et du contenu de vos données
        </Typography>
        </Box>
      </Box>

      {/* Summary Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card 
            sx={{ 
              height: '100%',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
              border: '1px solid rgba(25, 118, 210, 0.1)',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(45deg, rgba(25, 118, 210, 0.02) 0%, rgba(255, 193, 7, 0.02) 100%)',
                pointerEvents: 'none',
              },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: '0 20px 40px rgba(25, 118, 210, 0.2)',
                '&::before': {
                  background: 'linear-gradient(45deg, rgba(25, 118, 210, 0.05) 0%, rgba(255, 193, 7, 0.05) 100%)',
                }
              },
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 4, position: 'relative', zIndex: 1 }}>
              <Typography 
                color="textSecondary" 
                gutterBottom 
                sx={{ 
                  fontWeight: 700, 
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}
              >
                Lignes
              </Typography>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 800, 
                  background: 'linear-gradient(135deg, #1976D2 0%, #42A5F5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #42A5F5 0%, #1976D2 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    transition: 'all 0.3s ease',
                  }
                }}
              >
                {data.rows.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card 
            sx={{ 
              height: '100%',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
              border: '1px solid rgba(25, 118, 210, 0.1)',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(45deg, rgba(25, 118, 210, 0.02) 0%, rgba(255, 193, 7, 0.02) 100%)',
                pointerEvents: 'none',
              },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: '0 20px 40px rgba(25, 118, 210, 0.2)',
                '&::before': {
                  background: 'linear-gradient(45deg, rgba(25, 118, 210, 0.05) 0%, rgba(255, 193, 7, 0.05) 100%)',
                }
              },
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 4, position: 'relative', zIndex: 1 }}>
              <Typography 
                color="textSecondary" 
                gutterBottom 
                sx={{ 
                  fontWeight: 700, 
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}
              >
                Colonnes
              </Typography>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 800, 
                  background: 'linear-gradient(135deg, #1976D2 0%, #42A5F5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #42A5F5 0%, #1976D2 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    transition: 'all 0.3s ease',
                  }
                }}
              >
                {data.columns}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card 
            sx={{ 
              height: '100%',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
              border: '1px solid rgba(25, 118, 210, 0.1)',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: data.missing_values > 0 
                  ? 'linear-gradient(45deg, rgba(244, 67, 54, 0.02) 0%, rgba(255, 193, 7, 0.02) 100%)'
                  : 'linear-gradient(45deg, rgba(25, 118, 210, 0.02) 0%, rgba(255, 193, 7, 0.02) 100%)',
                pointerEvents: 'none',
              },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: data.missing_values > 0 
                  ? '0 20px 40px rgba(244, 67, 54, 0.2)'
                  : '0 20px 40px rgba(25, 118, 210, 0.2)',
                '&::before': {
                  background: data.missing_values > 0 
                    ? 'linear-gradient(45deg, rgba(244, 67, 54, 0.05) 0%, rgba(255, 193, 7, 0.05) 100%)'
                    : 'linear-gradient(45deg, rgba(25, 118, 210, 0.05) 0%, rgba(255, 193, 7, 0.05) 100%)',
                }
              },
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 4, position: 'relative', zIndex: 1 }}>
              <Typography 
                color="textSecondary" 
                gutterBottom 
                sx={{ 
                  fontWeight: 700, 
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}
              >
                Valeurs manquantes
              </Typography>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 800, 
                  background: data.missing_values > 0 
                    ? 'linear-gradient(135deg, #F44336 0%, #FF5722 100%)'
                    : 'linear-gradient(135deg, #1976D2 0%, #42A5F5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                  '&:hover': {
                    background: data.missing_values > 0 
                      ? 'linear-gradient(135deg, #FF5722 0%, #F44336 100%)'
                      : 'linear-gradient(135deg, #42A5F5 0%, #1976D2 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    transition: 'all 0.3s ease',
                  }
                }}
              >
                {data.missing_values.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card 
            sx={{ 
              height: '100%',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)',
              border: '1px solid rgba(25, 118, 210, 0.1)',
              borderRadius: 3,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: data.duplicates > 0 
                  ? 'linear-gradient(45deg, rgba(255, 152, 0, 0.02) 0%, rgba(255, 193, 7, 0.02) 100%)'
                  : 'linear-gradient(45deg, rgba(25, 118, 210, 0.02) 0%, rgba(255, 193, 7, 0.02) 100%)',
                pointerEvents: 'none',
              },
              '&:hover': {
                transform: 'translateY(-8px) scale(1.02)',
                boxShadow: data.duplicates > 0 
                  ? '0 20px 40px rgba(255, 152, 0, 0.2)'
                  : '0 20px 40px rgba(25, 118, 210, 0.2)',
                '&::before': {
                  background: data.duplicates > 0 
                    ? 'linear-gradient(45deg, rgba(255, 152, 0, 0.05) 0%, rgba(255, 193, 7, 0.05) 100%)'
                    : 'linear-gradient(45deg, rgba(25, 118, 210, 0.05) 0%, rgba(255, 193, 7, 0.05) 100%)',
                }
              },
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 4, position: 'relative', zIndex: 1 }}>
              <Typography 
                color="textSecondary" 
                gutterBottom 
                sx={{ 
                  fontWeight: 700, 
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}
              >
                Doublons
              </Typography>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 800, 
                  background: data.duplicates > 0 
                    ? 'linear-gradient(135deg, #FF9800 0%, #FFB74D 100%)'
                    : 'linear-gradient(135deg, #1976D2 0%, #42A5F5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                  '&:hover': {
                    background: data.duplicates > 0 
                      ? 'linear-gradient(135deg, #FFB74D 0%, #FF9800 100%)'
                      : 'linear-gradient(135deg, #42A5F5 0%, #1976D2 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    transition: 'all 0.3s ease',
                  }
                }}
              >
                {data.duplicates.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Column Information */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          <InfoIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
          Informations sur les Colonnes
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {data.column_names.map((column, index) => (
            <Chip
              key={index}
              label={`${column} (${data.column_types[column] || 'unknown'})`}
              color={getTypeColor(data.column_types[column] || 'unknown')}
              variant="outlined"
            />
          ))}
        </Box>
      </Box>

      {/* Data Preview Table */}
      <Typography variant="h6" gutterBottom>
        Aperçu des Données (5 premières lignes)
      </Typography>
      <TableContainer sx={{ maxHeight: 400, border: 1, borderColor: 'divider' }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {data.column_names.map((column, index) => (
                <TableCell key={index} sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>
                  {column}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.preview.slice(0, 5).map((row, rowIndex) => (
              <TableRow key={rowIndex} hover>
                {data.column_names.map((column, colIndex) => (
                  <TableCell key={colIndex}>
                    {row[column] !== null && row[column] !== undefined 
                      ? String(row[column]) 
                      : <Chip label="N/A" size="small" color="error" />
                    }
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {data.preview.length > 5 && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          ... et {data.rows - 5} autres lignes
        </Typography>
      )}
    </Paper>
  );
};

export default DataPreview;
