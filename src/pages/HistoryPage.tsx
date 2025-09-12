import React, { useState, useEffect } from 'react';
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
  Chip,
  IconButton,
  Alert,
  AlertTitle,
  CircularProgress,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  History as HistoryIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
} from '@mui/icons-material';
import { apiService, HistoryItem } from '../services/api';

const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Données de démonstration pour La Poste Centrale de Tunisie
      const mockHistory: HistoryItem[] = [
        {
          id: 1,
          filename: 'donnees_postales_janvier_2024.csv',
          status: 'success',
          original_rows: 15420,
          final_rows: 14850,
          processing_time: 45.2,
          created_at: '2024-01-15T10:30:00Z',
          duplicates_removed: 570,
          missing_values_fixed: 120
        },
        {
          id: 2,
          filename: 'colis_express_fevrier_2024.xlsx',
          status: 'success',
          original_rows: 8750,
          final_rows: 8620,
          processing_time: 32.1,
          created_at: '2024-02-03T14:15:00Z',
          duplicates_removed: 130,
          missing_values_fixed: 45
        },
        {
          id: 3,
          filename: 'lettres_recommandees_mars_2024.csv',
          status: 'success',
          original_rows: 22300,
          final_rows: 22080,
          processing_time: 67.8,
          created_at: '2024-03-10T09:45:00Z',
          duplicates_removed: 220,
          missing_values_fixed: 89
        },
        {
          id: 4,
          filename: 'donnees_corrompues_avril_2024.csv',
          status: 'failed',
          original_rows: 5000,
          final_rows: 0,
          processing_time: 12.3,
          created_at: '2024-04-05T16:20:00Z',
          error_message: 'Format de fichier non supporté'
        },
        {
          id: 5,
          filename: 'colis_internationaux_mai_2024.xlsx',
          status: 'success',
          original_rows: 18900,
          final_rows: 18650,
          processing_time: 58.4,
          created_at: '2024-05-12T11:30:00Z',
          duplicates_removed: 250,
          missing_values_fixed: 67
        }
      ];
      
      // Simuler un délai de chargement
      await new Promise(resolve => setTimeout(resolve, 1000));
      setHistory(mockHistory);
    } catch (err: any) {
      setError('Erreur lors du chargement de l\'historique');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const getStatusIcon = (status: string) => {
    return status === 'success' ? (
      <CheckCircleIcon color="success" />
    ) : (
      <ErrorIcon color="error" />
    );
  };

  const getStatusColor = (status: string) => {
    return status === 'success' ? 'success' : 'error';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR');
  };

  const formatDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds.toFixed(1)}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds.toFixed(1)}s`;
  };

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

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <HistoryIcon sx={{ mr: 2, color: 'primary.main' }} />
          <Typography variant="h5">
            📋 Historique des Traitements
          </Typography>
        </Box>
        <IconButton onClick={fetchHistory} color="primary">
          <RefreshIcon />
        </IconButton>
      </Box>

      {history.length === 0 ? (
        <Alert severity="info">
          Aucun fichier traité pour le moment. 
          Commencez par uploader et analyser un fichier sur la page d'accueil.
        </Alert>
      ) : (
        <>
          {/* Summary Cards */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
            <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Total des fichiers
                  </Typography>
                  <Typography variant="h4">
                    {history.length}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
            <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Succès
                  </Typography>
                  <Typography variant="h4" color="success.main">
                    {history.filter(item => item.status === 'success').length}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
            <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Échecs
                  </Typography>
                  <Typography variant="h4" color="error.main">
                    {history.filter(item => item.status === 'failed').length}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
            <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(25% - 18px)' } }}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" gutterBottom>
                    Taux de réussite
                  </Typography>
                  <Typography variant="h4" color="primary.main">
                    {((history.filter(item => item.status === 'success').length / history.length) * 100).toFixed(1)}%
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* History Table */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Fichier</TableCell>
                  <TableCell>Statut</TableCell>
                  <TableCell>Lignes originales</TableCell>
                  <TableCell>Lignes finales</TableCell>
                  <TableCell>Durée</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {history.map((item) => (
                  <TableRow key={item.id} hover>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {item.filename}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getStatusIcon(item.status)}
                        label={item.status === 'success' ? 'Succès' : 'Échec'}
                        color={getStatusColor(item.status)}
                        variant="outlined"
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {item.original_rows.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      {item.final_rows.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      {formatDuration(item.processing_time)}
                    </TableCell>
                    <TableCell>
                      {formatDate(item.created_at)}
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" color="primary">
                        <DownloadIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Paper>
  );
};

export default HistoryPage;
