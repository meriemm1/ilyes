import React, { useState, useCallback } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  LinearProgress,
  Alert,
  Chip,
  IconButton,
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import { apiService } from '../services/api';

interface FileUploadProps {
  onFileUploaded: (file: File) => void;
  onAnalysisComplete?: (data: any) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUploaded, onAnalysisComplete }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
      setUploadSuccess(false);
      onFileUploaded(selectedFile);
    }
  }, [onFileUploaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
    multiple: false,
  });

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);
    setError(null);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      const response = await apiService.uploadAndAnalyze(file);
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      setUploadSuccess(true);
      
      if (onAnalysisComplete) {
        onAnalysisComplete(response);
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Erreur lors de l\'upload du fichier');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setUploadProgress(0);
    setError(null);
    setUploadSuccess(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Box sx={{ mb: 4 }}>
      {!file ? (
        <Box
          {...getRootProps()}
          sx={{
            border: '3px dashed',
            borderColor: isDragActive ? 'primary.main' : 'rgba(0, 114, 45, 0.3)',
            borderRadius: 4,
            p: 8,
            textAlign: 'center',
            cursor: 'pointer',
            background: isDragActive 
              ? 'linear-gradient(135deg, rgba(0, 114, 45, 0.05) 0%, rgba(26, 139, 255, 0.05) 100%)'
              : 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 50%, #ffffff 100%)',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: isDragActive 
              ? '0 20px 60px rgba(0, 114, 45, 0.2)'
              : '0 10px 30px rgba(0, 114, 45, 0.1)',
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
            '&::after': {
              content: '""',
              position: 'absolute',
              top: -100,
              right: -100,
              width: 200,
              height: 200,
              background: 'radial-gradient(circle, rgba(0, 114, 45, 0.05) 0%, transparent 70%)',
              borderRadius: '50%',
              animation: 'float 8s ease-in-out infinite',
            },
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              borderColor: 'primary.main',
              background: 'linear-gradient(135deg, rgba(0, 114, 45, 0.08) 0%, rgba(26, 139, 255, 0.08) 100%)',
              transform: 'translateY(-3px) scale(1.01)',
              boxShadow: '0 25px 70px rgba(0, 114, 45, 0.25)',
            },
          }}
        >
          <input {...getInputProps()} />
          <Box sx={{ position: 'relative', zIndex: 1, mb: 4 }}>
            <CloudUploadIcon 
              sx={{ 
                fontSize: 80, 
                color: isDragActive ? 'primary.dark' : 'primary.main', 
                mb: 3,
                filter: 'drop-shadow(0 8px 16px rgba(25, 118, 210, 0.3))',
                animation: isDragActive ? 'bounce 1s infinite' : 'pulse 2s infinite',
                '&:hover': {
                  transform: 'scale(1.1) rotate(5deg)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                }
              }} 
            />
          </Box>
          <Typography 
            variant="h5" 
            gutterBottom 
            sx={{ 
              background: isDragActive 
                ? 'linear-gradient(135deg, #1976D2 0%, #42A5F5 100%)'
                : 'linear-gradient(135deg, #1976D2 0%, #42A5F5 50%, #1976D2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 700,
              letterSpacing: '-0.01em',
              mb: 3,
              '&:hover': {
                background: 'linear-gradient(135deg, #42A5F5 0%, #1976D2 50%, #42A5F5 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                transition: 'all 0.3s ease',
              }
            }}
          >
            {isDragActive ? 'Déposez le fichier postal ici...' : 'Glissez-déposez un fichier de données postales (Excel/CSV) ici, ou cliquez pour sélectionner'}
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ 
              mt: 2,
              fontWeight: 500,
              letterSpacing: '0.01em',
              opacity: 0.8,
              '&:hover': {
                opacity: 1,
                transition: 'opacity 0.3s ease',
              }
            }}
          >
            Formats acceptés: données postales (.csv, .xlsx, .xls)
          </Typography>
        </Box>
      ) : (
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <CheckCircleIcon color="success" />
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle1">{file.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {formatFileSize(file.size)}
              </Typography>
            </Box>
            <IconButton onClick={handleRemoveFile} color="error">
              <DeleteIcon />
            </IconButton>
          </Box>

          {isUploading && (
            <Box sx={{ mb: 2 }}>
              <LinearProgress 
                variant="determinate" 
                value={uploadProgress} 
                sx={{ mb: 1 }}
              />
              <Typography variant="body2" color="text.secondary">
                Upload en cours... {uploadProgress}%
              </Typography>
            </Box>
          )}

          {uploadSuccess && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Fichier uploadé avec succès ! L'analyse est en cours...
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <Box
              component="button"
              onClick={handleUpload}
              disabled={isUploading || uploadSuccess}
              sx={{
                backgroundColor: '#0072D', // Bleu La Poste
                color: 'white',
                fontWeight: 600,
                fontSize: '1rem',
                padding: '12px 24px',
                borderRadius: 2,
                textTransform: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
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
              <CloudUploadIcon sx={{ color: 'white' }} />
              {isUploading ? 'Upload en cours...' : 'Analyser le fichier'}
            </Box>
            
            {uploadSuccess && (
              <Chip
                icon={<CheckCircleIcon />}
                label="Analyse terminée"
                color="success"
                variant="outlined"
              />
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default FileUpload;
