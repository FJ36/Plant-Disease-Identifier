import React, { useCallback } from 'react';
import { Upload } from 'lucide-react';
import { motion } from 'motion/react';

interface ImageUploadProps {
  onImageSelect: (base64: string, mimeType: string) => void;
  disabled?: boolean;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect, disabled }) => {
  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result?.toString().split(',')[1];
      if (base64) {
        onImageSelect(base64, file.type);
      }
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full">
      <motion.div
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
          disabled 
            ? 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-900 cursor-not-allowed opacity-50' 
            : 'bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 cursor-pointer group'
        }`}
        id="drop-zone"
      >
        <input
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          disabled={disabled}
          title="Upload plant photo"
          id="file-input"
        />
        
        <div className="flex flex-col items-center gap-4">
          <div className={`p-4 rounded-2xl transition-all ${disabled ? 'bg-slate-100 dark:bg-slate-900 text-slate-300' : 'bg-slate-900 text-slate-400 group-hover:text-emerald-500 shadow-sm border border-slate-100 dark:border-slate-800'}`}>
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <span className="block text-sm font-bold text-white tracking-tight">Drop or Upload specimen image here</span>
            <span className="block text-[11px] text-slate-400 mt-2 font-medium">PNG or JPEG format · Max 10MB</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
