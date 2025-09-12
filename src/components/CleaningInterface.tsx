import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  Button,
  FormControlLabel,
  Checkbox,
  Alert,
  AlertTitle,
  CircularProgress,
  Card,
  CardContent,
  Grid,
  Divider,
  Chip,
} from '@mui/material';
import {
  AutoFixHigh as AutoFixHighIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

interface CleaningInterfaceProps {
  onClean: (options: CleaningOptions) => void;
  isCleaning?: boolean;
  cleaningComplete?: boolean;
}

interface CleaningOptions {
  removeDuplicates: boolean;
  fillMissingValues: boolean;
  standardizeText: boolean;
  removeOutliers: boolean;
  convertDataTypes: boolean;
}

const CleaningInterface: React.FC<CleaningInterfaceProps> = ({ 
  onClean, 
  isCleaning = false, 
  cleaningComplete = false 
}) => {
  const [options, setOptions] = useState<CleaningOptions>({
    removeDuplicates: true,
    fillMissingValues: true,
    standardizeText: true,
    removeOutliers: false,
    convertDataTypes: true,
  });

  const handleOptionChange = (option: keyof CleaningOptions) => {
    setOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const handleClean = () => {
    onClean(options);
  };

  const cleaningOptions = [
    {
      key: 'removeDuplicates' as keyof CleaningOptions,
      title: 'Supprimer les doublons',
      description: 'Identifie et supprime les lignes en double',
      recommended: true,
    },
    {
      key: 'fillMissingValues' as keyof CleaningOptions,
      title: 'Remplir les valeurs manquantes',
      description: 'Utilise des stratégies intelligentes pour remplir les cellules vides',
      recommended: true,
    },
    {
      key: 'standardizeText' as keyof CleaningOptions,
      title: 'Standardiser le texte',
      description: 'Uniformise la casse et supprime les espaces superflus',
      recommended: true,
    },
    {
      key: 'removeOutliers' as keyof CleaningOptions,
      title: 'Supprimer les valeurs aberrantes',
      description: 'Détecte et supprime les valeurs statistiquement aberrantes',
      recommended: false,
    },
    {
      key: 'convertDataTypes' as keyof CleaningOptions,
      title: 'Convertir les types de données',
      description: 'Optimise automatiquement les types de colonnes',
      recommended: true,
    },
  ];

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
          <AutoFixHighIcon sx={{ color: 'white', fontSize: 28 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
            Interface de Nettoyage
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Configurez et exécutez le nettoyage intelligent de vos données
          </Typography>
        </Box>
      </Box>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Sélectionnez les options de nettoyage que vous souhaitez appliquer à vos données.
        Les options recommandées sont pré-sélectionnées pour un nettoyage optimal.
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        {cleaningOptions.map((option) => (
          <Box sx={{ width: { xs: '100%', sm: 'calc(50% - 8px)' } }} key={option.key}>
            <Card 
              variant="outlined" 
              sx={{ 
                height: '100%',
                border: options[option.key] ? 2 : 1,
                borderColor: options[option.key] ? 'primary.main' : 'divider',
                bgcolor: options[option.key] ? 'primary.50' : 'background.paper',
              }}
            >
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={options[option.key]}
                        onChange={() => handleOptionChange(option.key)}
                        color="primary"
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                          {option.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {option.description}
                        </Typography>
                        {option.recommended && (
                          <Chip
                            label="Recommandé"
                            size="small"
                            color="success"
                            variant="outlined"
                            sx={{ mt: 1 }}
                          />
                        )}
                      </Box>
                    }
                    sx={{ alignItems: 'flex-start', m: 0 }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Box
          component="button"
          onClick={handleClean}
          disabled={isCleaning || cleaningComplete}
          sx={{
            minWidth: 200,
            height: 48,
            fontSize: '1.1rem',
            fontWeight: 700,
            borderRadius: 2,
            textTransform: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            backgroundColor: '#0072D', // Bleu La Poste
            color: 'white',
            boxShadow: '0 4px 12px rgba(0, 114, 45, 0.2)',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: '#1A8BFF', // Bleu La Poste plus clair
              boxShadow: '0 6px 16px rgba(0, 114, 45, 0.3)',
              transform: 'translateY(-2px)',
            },
            '&:disabled': {
              backgroundColor: '#B0BEC5',
              color: 'rgba(0, 0, 0, 0.6)',
              opacity: 0.6,
              cursor: 'not-allowed',
            },
          }}
        >
          {isCleaning ? (
            <CircularProgress size={20} sx={{ color: 'white' }} />
          ) : cleaningComplete ? (
            <CheckCircleIcon sx={{ color: 'white' }} />
          ) : (
            <AutoFixHighIcon sx={{ color: 'white' }} />
          )}
          {isCleaning 
            ? 'Nettoyage en cours...' 
            : cleaningComplete 
            ? 'Nettoyage terminé !' 
            : 'Nettoyer les données'
          }
        </Box>
      </Box>

      {cleaningComplete && (
        <Alert severity="success" sx={{ mt: 3 }}>
          <AlertTitle>Nettoyage terminé avec succès !</AlertTitle>
          Vos données ont été nettoyées selon les options sélectionnées. 
          Consultez les résultats ci-dessous pour voir les améliorations.
        </Alert>
      )}

      {isCleaning && (
        <Alert severity="info" sx={{ mt: 3 }}>
          <AlertTitle>Nettoyage en cours...</AlertTitle>
          Veuillez patienter pendant que nous nettoyons vos données. 
          Cette opération peut prendre quelques instants selon la taille du fichier.
        </Alert>
      )}
    </Paper>
  );
};

export default CleaningInterface;
