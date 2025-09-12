import React, { useState, useEffect } from 'react';
import {
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  AlertTitle,
  IconButton,
  Divider,
} from '@mui/material';
import {
  BarChart as BarChartIcon,
  Refresh as RefreshIcon,
  TrendingUp as TrendingUpIcon,
  Speed as SpeedIcon,
  DataUsage as DataUsageIcon,
} from '@mui/icons-material';
import Plot from 'react-plotly.js';
import { apiService, Statistics } from '../services/api';

const StatisticsPage: React.FC = () => {
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Données de démonstration pour La Poste Centrale de Tunisie
      const mockStatistics: Statistics = {
        total_files: 47,
        success_rate: 89.4,
        avg_processing_time: 45.2,
        total_rows_processed: 1250000,
        total_duplicates_removed: 15420,
        total_missing_fixed: 8920,
        files_today: 8,
        successful_files: 42
      };
      
      // Simuler un délai de chargement
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatistics(mockStatistics);
    } catch (err: any) {
      setError('Erreur lors du chargement des statistiques');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistics();
  }, []);

  if (loading) {
    return (
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 200 }}>
          <CircularProgress />
        </Box>
      </Paper>
    );
  }

  if (error) {
    return (
      <Paper elevation={3} sx={{ p: 4 }}>
        <Alert severity="error">
          <AlertTitle>Erreur</AlertTitle>
          {error}
        </Alert>
      </Paper>
    );
  }

  if (!statistics) {
    return (
      <Paper elevation={3} sx={{ p: 4 }}>
        <Alert severity="info">
          Aucune donnée statistique disponible pour le moment.
        </Alert>
      </Paper>
    );
  }

  // Prepare chart data
  const successRateData = [
    {
      x: ['Taux de réussite'],
      y: [statistics.success_rate],
      type: 'bar' as const,
      marker: { color: statistics.success_rate >= 80 ? '#4caf50' : statistics.success_rate >= 60 ? '#ff9800' : '#f44336' },
    }
  ];

  const processingTimeData = [
    {
      x: ['Temps moyen de traitement'],
      y: [statistics.avg_processing_time],
      type: 'bar' as const,
      marker: { color: '#2196f3' },
    }
  ];

  const filesProcessedData = [
    {
      labels: ['Fichiers réussis', 'Fichiers échoués'],
      values: [statistics.successful_files, statistics.total_files - statistics.successful_files],
      type: 'pie' as const,
      marker: {
        colors: ['#4caf50', '#f44336']
      }
    }
  ];

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <BarChartIcon sx={{ mr: 2, color: 'primary.main' }} />
          <Typography variant="h5">
            📊 Statistiques et Métriques
          </Typography>
        </Box>
        <IconButton onClick={fetchStatistics} color="primary">
          <RefreshIcon />
        </IconButton>
      </Box>

      {/* Key Metrics Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DataUsageIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography color="textSecondary">
                  Total des fichiers
                </Typography>
              </Box>
              <Typography variant="h4">
                {statistics.total_files.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUpIcon sx={{ mr: 1, color: 'success.main' }} />
                <Typography color="textSecondary">
                  Taux de réussite
                </Typography>
              </Box>
              <Typography variant="h4" color="success.main">
                {statistics.success_rate.toFixed(1)}%
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <SpeedIcon sx={{ mr: 1, color: 'info.main' }} />
                <Typography color="textSecondary">
                  Temps moyen
                </Typography>
              </Box>
              <Typography variant="h4" color="info.main">
                {statistics.avg_processing_time.toFixed(2)}s
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DataUsageIcon sx={{ mr: 1, color: 'warning.main' }} />
                <Typography color="textSecondary">
                  Fichiers aujourd'hui
                </Typography>
              </Box>
              <Typography variant="h4" color="warning.main">
                {statistics.files_today}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Data Processing Metrics */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Lignes traitées
              </Typography>
              <Typography variant="h5">
                {statistics.total_rows_processed.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Doublons supprimés
              </Typography>
              <Typography variant="h5" color="success.main">
                {statistics.total_duplicates_removed.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Valeurs manquantes corrigées
              </Typography>
              <Typography variant="h5" color="info.main">
                {statistics.total_missing_fixed.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Fichiers réussis
              </Typography>
              <Typography variant="h5" color="success.main">
                {statistics.successful_files.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* Charts Section */}
      <Typography variant="h6" gutterBottom>
        📈 Visualisations
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Taux de Réussite
              </Typography>
              <Plot
                data={successRateData}
                layout={{
                  height: 300,
                  margin: { t: 20, b: 40, l: 40, r: 20 },
                  yaxis: { range: [0, 100] },
                  showlegend: false,
                }}
                config={{ displayModeBar: false }}
              />
            </CardContent>
          </Card>
        </Box>
        
        <Box sx={{ flex: 1 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Temps de Traitement Moyen
              </Typography>
              <Plot
                data={processingTimeData}
                layout={{
                  height: 300,
                  margin: { t: 20, b: 40, l: 40, r: 20 },
                  showlegend: false,
                }}
                config={{ displayModeBar: false }}
              />
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Paper>
  );
};

export default StatisticsPage;
