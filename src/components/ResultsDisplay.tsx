import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  Card,
  CardContent,
  Chip,
  Divider,
  Alert,
  AlertTitle,
} from '@mui/material';
import {
  Compare as CompareIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

interface ResultsDisplayProps {
  originalData: any;
  cleanedData: any;
  report: {
    original_rows: number;
    cleaned_rows: number;
    missing_values_removed: number;
    duplicates_removed: number;
    cleaning_time: string;
    quality_score: number;
  };
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ 
  originalData, 
  cleanedData, 
  report 
}) => {
  // Vérifications de sécurité pour éviter les erreurs
  const originalRows = originalData?.rows || 0;
  const cleanedRows = cleanedData?.rows || 0;
  const originalQuality = originalData?.quality_score || 0;
  const cleanedQuality = cleanedData?.quality_score || 0;
  
  const improvementPercentage = originalRows > 0 
    ? ((originalRows - cleanedRows) / originalRows * 100).toFixed(1)
    : 0;

  const qualityImprovement = cleanedQuality - originalQuality;

  return (
    <Paper 
      elevation={0} 
      sx={{ 
        p: 4, 
        mb: 4,
        background: 'white',
        border: '1px solid #E0E0E0',
        borderRadius: 2,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 1,
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mr: 2,
          }}
        >
          <CompareIcon sx={{ color: 'white', fontSize: 28 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
            Résultats du Nettoyage
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Analyse complète des améliorations apportées à vos données
          </Typography>
        </Box>
      </Box>

      {/* Summary Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card 
            sx={{ 
              height: '100%',
              background: 'white',
              border: '1px solid #E0E0E0',
              borderRadius: 2,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Typography color="textSecondary" gutterBottom sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Lignes supprimées
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main' }}>
                {((report?.original_rows || 0) - (report?.cleaned_rows || 0)).toLocaleString()}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {improvementPercentage}% de réduction
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card 
            sx={{ 
              height: '100%',
              background: 'white',
              border: '1px solid #E0E0E0',
              borderRadius: 2,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Typography color="textSecondary" gutterBottom sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Doublons supprimés
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                {(report?.duplicates_removed || 0).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card 
            sx={{ 
              height: '100%',
              background: 'white',
              border: '1px solid #E0E0E0',
              borderRadius: 2,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Typography color="textSecondary" gutterBottom sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Valeurs manquantes remplies
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'info.main' }}>
                {(report?.missing_values_removed || 0).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card 
            sx={{ 
              height: '100%',
              background: 'white',
              border: '1px solid #E0E0E0',
              borderRadius: 2,
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <Typography color="textSecondary" gutterBottom sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Temps de traitement
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                {report?.cleaning_time || '0s'}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Quality Improvement */}
      <Card sx={{ mb: 4, bgcolor: 'success.50' }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <TrendingUpIcon sx={{ mr: 1, color: 'success.main' }} />
            <Typography variant="h6">
              Amélioration de la Qualité
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h4" color="success.main">
              +{qualityImprovement} points
            </Typography>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Score initial: {originalData.quality_score}/100
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Score final: {cleanedData.quality_score}/100
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Before/After Comparison */}
      <Typography variant="h6" gutterBottom>
        Comparaison Avant/Après
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, mb: 4 }}>
        <Box sx={{ flex: 1 }}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle1" gutterBottom color="error.main">
                📊 Données Originales
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="body2">
                  <strong>Lignes:</strong> {(originalData?.rows || 0).toLocaleString()}
                </Typography>
                <Typography variant="body2">
                  <strong>Colonnes:</strong> {originalData?.columns || 0}
                </Typography>
                <Typography variant="body2">
                  <strong>Valeurs manquantes:</strong> {(originalData?.missing_values || 0).toLocaleString()}
                </Typography>
                <Typography variant="body2">
                  <strong>Doublons:</strong> {(originalData?.duplicates || 0).toLocaleString()}
                </Typography>
                <Typography variant="body2">
                  <strong>Score de qualité:</strong> {originalData?.quality_score || 0}/100
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ flex: 1 }}>
          <Card variant="outlined" sx={{ borderColor: 'success.main' }}>
            <CardContent>
              <Typography variant="subtitle1" gutterBottom color="success.main">
                ✨ Données Nettoyées
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="body2">
                  <strong>Lignes:</strong> {(cleanedData?.rows || 0).toLocaleString()}
                </Typography>
                <Typography variant="body2">
                  <strong>Colonnes:</strong> {cleanedData?.columns || 0}
                </Typography>
                <Typography variant="body2">
                  <strong>Valeurs manquantes:</strong> {(cleanedData?.missing_values || 0).toLocaleString()}
                </Typography>
                <Typography variant="body2">
                  <strong>Doublons:</strong> {(cleanedData?.duplicates || 0).toLocaleString()}
                </Typography>
                <Typography variant="body2">
                  <strong>Score de qualité:</strong> {cleanedData?.quality_score || 0}/100
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Quality Score Display */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          🎯 Score de Qualité Final
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
            {report?.quality_score || 0}/100
          </Typography>
          <Chip
            icon={<CheckCircleIcon />}
            label="Données Optimisées"
            color="success"
            variant="filled"
            sx={{ fontSize: '0.9rem' }}
          />
        </Box>
      </Box>

      {/* Success Alert */}
      <Alert severity="success" sx={{ mt: 3 }}>
        <AlertTitle>Nettoyage terminé avec succès !</AlertTitle>
        Vos données ont été nettoyées et optimisées. 
        Vous pouvez maintenant télécharger le fichier nettoyé ou continuer avec d'autres opérations.
      </Alert>
    </Paper>
  );
};

export default ResultsDisplay;
