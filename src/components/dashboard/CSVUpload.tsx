import React, { useState, useRef } from 'react';
import { Upload, FileSpreadsheet, X, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface CSVUploadProps {
  onDataParsed: (numbers: number[]) => void;
  label?: string;
}

export const CSVUpload = ({ onDataParsed, label = "Upload Sales CSV" }: CSVUploadProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const parseCSVText = (text: string) => {
    // Split text by lines
    const lines = text.split(/\r?\n/).map(line => line.trim()).filter(line => line.length > 0);
    if (lines.length === 0) {
      toast.error("The uploaded file is empty.");
      return;
    }

    // Attempt to detect columns
    const firstLine = lines[0];
    const columns = firstLine.split(',').map(col => col.trim().toLowerCase());
    
    // Key words we want to match for sales figures
    const salesKeywords = ['sale', 'sales', 'revenue', 'amount', 'value', 'price', 'usd', 'dollar', 'dollars', 'pkr', 'rs', 'total'];
    let targetColIndex = -1;

    // Check if the first line is actually a header
    const hasHeader = columns.some(col => 
      isNaN(Number(col)) && salesKeywords.some(keyword => col.includes(keyword))
    );

    if (hasHeader) {
      // Find the index of the column that matches any sales keyword
      targetColIndex = columns.findIndex(col => 
        salesKeywords.some(keyword => col.includes(keyword))
      );
    }

    let extractedNumbers: number[] = [];

    // If we found a matching header column, parse data starting from line 1
    if (hasHeader && targetColIndex !== -1) {
      for (let i = 1; i < lines.length; i++) {
        const row = lines[i].split(',');
        if (row.length > targetColIndex) {
          const val = parseFloat(row[targetColIndex].trim());
          if (!isNaN(val)) {
            extractedNumbers.push(val);
          }
        }
      }
    } else {
      // Fallback: search all fields in all lines and collect any numbers
      lines.forEach((line, index) => {
        // If first line was NOT a header, parse it as data as well
        if (index === 0 && hasHeader) return;
        
        const parts = line.split(',');
        parts.forEach(part => {
          const val = parseFloat(part.trim());
          if (!isNaN(val)) {
            extractedNumbers.push(val);
          }
        });
      });
    }

    // Filter out invalid/zero/negative numbers
    extractedNumbers = extractedNumbers.filter(num => num > 0);

    if (extractedNumbers.length === 0) {
      toast.error("Could not extract any valid positive numbers from the CSV.");
      return;
    }

    onDataParsed(extractedNumbers);
    toast.success(`Successfully loaded ${extractedNumbers.length} sales data points!`);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      processFile(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.name.endsWith('.csv') && file.type !== "text/csv") {
      toast.error("Please upload a valid CSV (.csv) file.");
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result;
      if (typeof text === 'string') {
        parseCSVText(text);
      }
    };
    reader.onerror = () => {
      toast.error("Failed to read the file.");
    };
    reader.readAsText(file);
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2 select-none">
      <div 
        className={`relative border-2 border-dashed rounded-xl p-6 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer text-center group
          ${dragActive 
            ? "border-dashboard-accent bg-dashboard-accent/5" 
            : "border-dashboard-border bg-dashboard-surface hover:border-dashboard-accent/40 hover:bg-dashboard-surfaceHover/30"
          }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept=".csv"
          onChange={handleChange}
        />

        {fileName ? (
          <div className="flex flex-col items-center space-y-2">
            <div className="bg-emerald-50 text-dashboard-accent border border-emerald-100 p-3 rounded-full animate-soft-pulse">
              <FileSpreadsheet className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-dashboard-textPrimary truncate max-w-[200px]">
                {fileName}
              </p>
              <p className="text-[10px] text-dashboard-textMuted flex items-center justify-center space-x-1 mt-0.5">
                <CheckCircle className="h-3 w-3 text-dashboard-success" />
                <span>CSV File Loaded</span>
              </p>
            </div>
            <button
              onClick={clearFile}
              className="text-[10px] bg-red-50 hover:bg-red-100 text-red-600 px-2 py-1 rounded-md border border-red-100 flex items-center space-x-1 font-semibold transition-all mt-1"
            >
              <X className="h-3 w-3" />
              <span>Clear File</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2">
            <div className="bg-slate-50 border border-slate-100 text-dashboard-textMuted p-3 rounded-full group-hover:text-dashboard-accent group-hover:bg-dashboard-accent/5 group-hover:border-dashboard-accent/10 transition-all duration-300">
              <Upload className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-dashboard-textPrimary block">
                {label}
              </span>
              <span className="text-[10px] text-dashboard-textMuted block mt-1 leading-normal max-w-[220px]">
                Drag and drop your sales history `.csv` here, or <span className="text-dashboard-accent underline group-hover:text-emerald-600">click to browse</span>.
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default CSVUpload;
