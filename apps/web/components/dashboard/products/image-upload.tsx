"use client";

import { useState } from "react";
import React from "react";
import { X, Upload } from "lucide-react";
import { Button } from "@/components/ui";

type ImageUploadProps = {
  existingImages?: string[];
  headerMsg?: string;
  maxFiles?: number;
  onFilesSelected: (files: File[]) => void;
  selectedFiles: File[];
  accept?: string;
};

export function ImageUpload({
  existingImages = [],
  maxFiles = 2,
  headerMsg,
  onFilesSelected,
  selectedFiles,
  accept = "image/*",
}: ImageUploadProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const [previews, setPreviews] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remainingSlots = maxFiles - selectedFiles.length;
    const filesToAdd = files.slice(0, remainingSlots);

    // Create previews
    filesToAdd.map((file) => {
      const reader = new FileReader();
      let preview = "";
      reader.onloadend = () => {
        setPreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
      return preview;
    });

    onFilesSelected([...selectedFiles, ...filesToAdd]);
    console.log("Selected files:", [...selectedFiles, ...filesToAdd]);
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setPreviews(newPreviews);
    onFilesSelected(newFiles);
  };

  return (
    <div>
      <label className="text-xs font-semibold text-slate-600">
        Product Images (Max {maxFiles}) 
      </label>
      {headerMsg && (
        <p className="mt-1 text-xs text-slate-500">{headerMsg}</p>
      )}

      <div className="mt-2 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-6">
        <div className="text-center">
          <Upload className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm text-slate-600">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-slate-500">PNG, JPG, GIF up to 5MB</p>
        </div>

        <input
          type="file"
          multiple
          accept={accept}
          onChange={handleFileChange}
          className="mt-4 hidden"
          id="file-upload"
          disabled={selectedFiles.length >= maxFiles}
          ref={fileInputRef}
        />
        <label htmlFor="file-upload" className="mt-4 block">
          <Button
            onClick={handleButtonClick}
            disabled={selectedFiles.length >= maxFiles}
            className="mx-auto"
          >
            Select Files
          </Button>
        </label>
      </div>

      {selectedFiles.length > 0 && (
        <div className="mt-4 grid gap-3 grid-cols-2">
          {selectedFiles.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="relative rounded-lg bg-slate-100 p-3"
            >
              {previews[index] && (
                <img
                  src={previews[index]}
                  alt={`Preview ${index + 1}`}
                  className="h-32 w-full rounded object-cover"
                />
              )}
              <div className="mt-2 truncate text-xs font-medium text-slate-600">
                {file.name}
              </div>
              <button
                onClick={() => removeFile(index)}
                className="absolute right-2 top-2 rounded bg-red-500/90 p-1 text-white hover:bg-red-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
      {existingImages && existingImages.length > 0 && (
        <>
          <span className="mt-6 block text-sm font-semibold text-slate-600">
            Existing Images ({existingImages.length})
          </span>
          <div className="mt-1 grid gap-3 grid-cols-2">
            {existingImages.map((url, index) => (
              <div
                key={`existing-${index}`}
                className="relative rounded-lg bg-slate-100 p-3"
              >
                <img
                  src={url}
                  alt={`Existing Image ${index + 1}`}
                  className="h-32 w-full rounded object-cover"
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
