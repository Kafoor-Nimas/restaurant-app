"use client";

import { useRef, ChangeEvent, DragEvent } from "react";
import Image from "next/image";

interface ProductImageUploaderProps {
  imageUrl: string | null;
  filename: string;
  showUploadProgress: boolean;
  onSelectFile: (file: File) => void;
  onRemoveImage: () => void;
}

export default function ProductImageUploader({
  imageUrl,
  filename,
  showUploadProgress,
  onSelectFile,
  onRemoveImage,
}: ProductImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onSelectFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) onSelectFile(file);
  };

  const handleRemove = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onRemoveImage();
  };

  return (
    <div className="lg:col-span-5 flex flex-col gap-4">
      <span className="font-label text-label-lg text-on-surface-card">Product image upload</span>

      {/* Dropzone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="rounded-xl border-2 border-dashed border-outline bg-surface p-6 text-center flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary transition-colors min-h-[200px]"
      >
        <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            cloud_upload
          </span>
        </div>
        <div>
          <p className="font-label text-label-lg text-on-surface-card">
            Drag and drop dish photo
          </p>
          <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
            or click to browse · JPG, PNG, WebP
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Upload Progress */}
      {showUploadProgress && (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-muted">
              Uploading to Cloudinary...
            </span>
            <span className="font-label text-label-md text-primary tabular-nums">100%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-muted overflow-hidden">
            <div className="h-full bg-primary rounded-full w-full" />
          </div>
        </div>
      )}

      {/* Image Preview Card */}
      {imageUrl && (
        <div className="rounded-xl border border-outline-variant bg-surface overflow-hidden">
          <div className="relative aspect-[4/3] bg-surface-muted">
            <Image
              src={imageUrl}
              alt="Selected dish preview"
              fill
              unoptimized={imageUrl.startsWith("blob:")}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="px-4 py-3 flex items-center justify-between gap-2">
            <span className="font-body text-body-sm text-on-surface-muted truncate">
              {filename}
            </span>
            <button
              type="button"
              onClick={handleRemove}
              className="font-label text-label-md text-on-danger-container bg-danger-container px-2.5 py-1 rounded hover:opacity-90"
            >
              Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
}