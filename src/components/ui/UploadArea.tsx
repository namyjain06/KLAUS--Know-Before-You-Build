import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

interface UploadAreaProps {
  accept: string;
  label: string;
  onUploadSuccess: (filename: string, fileType: string) => void;
  isLoading?: boolean;
}

export const UploadArea: React.FC<UploadAreaProps> = ({
  accept,
  label,
  onUploadSuccess,
  isLoading = false
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const simulateUpload = (selectedFile: File) => {
    setError(null);
    setFile(selectedFile);
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          onUploadSuccess(selectedFile.name, selectedFile.name.split('.').pop() || 'txt');
          return 100;
        }
        return prevProgress + 10;
      });
    }, 150);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      const extension = '.' + droppedFile.name.split('.').pop()?.toLowerCase();
      
      if (accept.split(',').map(s => s.trim().toLowerCase()).includes(extension)) {
        simulateUpload(droppedFile);
      } else {
        setError(`Invalid file type. Please upload a file matching: ${accept}`);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all ${
          dragActive 
            ? 'border-blue-500 bg-blue-50/30' 
            : 'border-slate-200 hover:border-slate-300 bg-slate-50/20'
        } ${isUploading || isLoading ? 'pointer-events-none' : 'cursor-pointer'}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileInput}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept={accept}
          onChange={handleChange}
        />

        {!file && !isUploading && !isLoading && (
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mb-3 hover:scale-105 transition-transform">
              <UploadCloud size={24} />
            </div>
            <p className="text-sm font-semibold text-slate-800 mb-1">{label}</p>
            <p className="text-xs text-slate-500">
              Drag & drop or <span className="text-blue-600 font-medium hover:underline">browse</span> your local files
            </p>
            <p className="text-[10px] text-slate-400 mt-2">
              Accepted formats: {accept}
            </p>
          </div>
        )}

        {(isUploading || isLoading) && (
          <div className="w-full flex flex-col items-center text-center max-w-xs">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-3 animate-pulse">
              <FileText size={20} />
            </div>
            <p className="text-xs font-medium text-slate-700 mb-1 truncate w-full">
              {file?.name || 'Uploading file...'}
            </p>
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
              <div 
                className="bg-blue-600 h-1.5 rounded-full transition-all duration-150"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-500 mt-1.5">{uploadProgress}% uploaded</p>
          </div>
        )}

        {file && !isUploading && !isLoading && !error && (
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-3">
              <CheckCircle2 size={22} />
            </div>
            <p className="text-sm font-medium text-slate-800 truncate max-w-xs mb-1">{file.name}</p>
            <p className="text-xs text-emerald-600 font-medium">Ready for audit analysis</p>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
                setError(null);
              }}
              className="text-[10px] text-rose-500 mt-3 font-semibold hover:underline"
            >
              Remove file
            </button>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-3">
              <AlertCircle size={22} />
            </div>
            <p className="text-xs font-semibold text-rose-700 mb-1">{error}</p>
            <p className="text-[10px] text-slate-500">Click to try uploading again</p>
          </div>
        )}
      </div>
    </div>
  );
};
