export interface FileUploadState {
  file: File | null;
  isUploading: boolean;
  uploadProgress: number;
  error: string | null;
}

export interface DataState {
  preview: any | null;
  analysis: any | null;
  isAnalyzing: boolean;
  error: string | null;
}

export interface CleaningState {
  isCleaning: boolean;
  cleanedData: any | null;
  cleaningReport: any | null;
  error: string | null;
}

export interface AppState {
  currentPage: 'home' | 'history' | 'statistics';
  fileUpload: FileUploadState;
  data: DataState;
  cleaning: CleaningState;
}
