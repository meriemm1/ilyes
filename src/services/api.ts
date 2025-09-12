import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface DataPreview {
  rows: number;
  columns: number;
  column_names: string[];
  column_types: { [key: string]: string };
  missing_values: number;
  duplicates: number;
  preview: any[];
  sample_data: any[];
}

export interface AnalysisResult {
  quality_score: number;
  problems: Array<{
    severity: 'high' | 'medium' | 'low';
    description: string;
  }>;
  recommendations: string[];
}

export interface UploadResponse {
  success: boolean;
  filename: string;
  file_size: number;
  data_preview: DataPreview;
  analysis: AnalysisResult;
  processing_timestamp: string;
}

export interface HistoryItem {
  id: number;
  filename: string;
  status: 'success' | 'failed';
  original_rows: number;
  final_rows: number;
  processing_time: number;
  created_at: string;
  duplicates_removed?: number;
  missing_values_fixed?: number;
  error_message?: string;
}

export interface Statistics {
  total_files: number;
  success_rate: number;
  avg_processing_time: number;
  total_rows_processed: number;
  total_duplicates_removed: number;
  total_missing_fixed: number;
  files_today: number;
  successful_files: number;
}

// API Functions
export const apiService = {
  // Upload and analyze file
  uploadAndAnalyze: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/upload-and-analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  // Get processing history
  getHistory: async (limit: number = 20): Promise<HistoryItem[]> => {
    const response = await api.get(`/history?limit=${limit}`);
    return response.data.history;
  },

  // Get statistics
  getStatistics: async (): Promise<Statistics> => {
    const response = await api.get('/stats');
    return response.data.statistics;
  },

  // Clean data
  cleanData: async (data: any): Promise<any> => {
    const response = await api.post('/clean-data', data);
    return response.data;
  },

  // Health check
  healthCheck: async (): Promise<any> => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
