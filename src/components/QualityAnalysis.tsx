import React from 'react';
import {
  Paper,
  Typography,
  Box,
  LinearProgress,
  Alert,
  AlertTitle,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  CheckCircle as CheckCircleIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

interface QualityAnalysisProps {
  analysis: {
    quality_score: number;
    problems: Array<{
      severity: 'high' | 'medium' | 'low';
      description: string;
    }>;
    recommendations: string[];
  } | null;
}

const QualityAnalysis: React.FC<QualityAnalysisProps> = ({ analysis }) => {
  if (!analysis) {
    return (
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          🔍 Analyse de Qualité
        </Typography>
        <Alert severity="info">
          L'analyse de qualité sera disponible après l'upload du fichier.
        </Alert>
      </Paper>
    );
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <ErrorIcon color="error" />;
      case 'medium':
        return <WarningIcon color="warning" />;
      case 'low':
        return <InfoIcon color="info" />;
      default:
        return <InfoIcon />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'info';
      default:
        return 'default';
    }
  };

  const getQualityColor = (score: number) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'error';
  };

  const getQualityLabel = (score: number) => {
    if (score >= 80) return 'Excellente';
    if (score >= 60) return 'Bonne';
    if (score >= 40) return 'Moyenne';
    return 'Faible';
  };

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
          <TrendingUpIcon sx={{ color: 'white', fontSize: 28 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
            Analyse de Qualité des Données
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Évaluation complète de la qualité et de l'intégrité de vos données
          </Typography>
        </Box>
      </Box>

      {/* Quality Score */}
      <Card sx={{ mb: 4, bgcolor: 'grey.50' }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">
              Score de Qualité Global
            </Typography>
            <Chip
              label={`${analysis.quality_score}/100 - ${getQualityLabel(analysis.quality_score)}`}
              color={getQualityColor(analysis.quality_score)}
              variant="filled"
            />
          </Box>
          <LinearProgress
            variant="determinate"
            value={analysis.quality_score}
            sx={{
              height: 10,
              borderRadius: 5,
              bgcolor: 'grey.200',
              '& .MuiLinearProgress-bar': {
                borderRadius: 5,
              },
            }}
          />
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        {/* Problems */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" gutterBottom>
            🚨 Problèmes Détectés
          </Typography>
          {analysis.problems.length === 0 ? (
            <Alert severity="success">
              <AlertTitle>Excellent !</AlertTitle>
              Aucun problème majeur détecté dans vos données.
            </Alert>
          ) : (
            <List>
              {analysis.problems.map((problem, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemIcon>
                    {getSeverityIcon(problem.severity)}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body1">
                          {problem.description}
                        </Typography>
                        <Chip
                          label={problem.severity.toUpperCase()}
                          size="small"
                          color={getSeverityColor(problem.severity)}
                          variant="outlined"
                        />
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}
        </Box>

        {/* Recommendations */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" gutterBottom>
            💡 Recommandations
          </Typography>
          {analysis.recommendations.length === 0 ? (
            <Alert severity="info">
              Aucune recommandation spécifique pour ce fichier.
            </Alert>
          ) : (
            <List>
              {analysis.recommendations.map((recommendation, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary={recommendation}
                    primaryTypographyProps={{ variant: 'body2' }}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </Box>
      </Box>
    </Paper>
  );
};

export default QualityAnalysis;
