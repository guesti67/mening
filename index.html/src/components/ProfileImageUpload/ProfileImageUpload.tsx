import React, { useState, useRef, useEffect } from 'react';
import { User, Camera, Upload, Trash2, CheckCircle2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProfileImageUploadProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showUploadButton?: boolean;
  className?: string;
}

export const ProfileImageUpload: React.FC<ProfileImageUploadProps> = ({
  size = 'xl',
  showUploadButton = true,
  className = '',
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load persisted user-uploaded photo from localStorage on mount if present
  useEffect(() => {
    try {
      const savedPhoto = localStorage.getItem('as_fergana_user_profile_photo');
      if (savedPhoto) {
        setImageSrc(savedPhoto);
      }
    } catch {
      // Storage unavailable or private mode
    }
  }, []);

  const handleFile = (file: File) => {
    if (!file) return;

    // Validate mime type: JPG, JPEG, PNG, WEBP
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload a valid image file (.jpg, .jpeg, .png, .webp)');
      return;
    }

    // Maximum file size 10MB
    if (file.size > 10 * 1024 * 1024) {
      alert('Image size exceeds 10MB limit. Please choose a smaller image.');
      return;
    }

    // Native browser preview
    const objectUrl = URL.createObjectURL(file);
    setImageSrc(objectUrl);

    // Also persist base64 to localStorage so page refreshes retain the user's photo
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      if (base64) {
        try {
          localStorage.setItem('as_fergana_user_profile_photo', base64);
        } catch {
          // If quota exceeded, objectUrl still serves the session
        }
      }
    };
    reader.readAsDataURL(file);

    setUploadSuccess(true);
    setTimeout(() => setUploadSuccess(false), 3500);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageSrc(null);
    try {
      localStorage.removeItem('as_fergana_user_profile_photo');
    } catch {
      // ignore
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Dimensions based on size
  const dimensions = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36 md:w-44 md:h-44',
    xl: 'w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64',
  }[size];

  return (
    <div id="profile-upload-container" className={`relative flex flex-col items-center group ${className}`}>
      {/* Hidden native input */}
      <input
        ref={fileInputRef}
        type="file"
        id="profile-photo-file-input"
        accept="image/jpeg,image/png,image/webp,image/jpg"
        onChange={handleFileInputChange}
        className="hidden"
        aria-label="Upload your profile photo"
      />

      {/* Main Avatar Container with Bold Typography Theme */}
      <div
        className={`relative ${dimensions} rounded-full p-1 transition-all duration-500 cursor-pointer ${
          isDragging
            ? 'scale-105 ring-4 ring-[#FF7A00] shadow-[0_0_40px_rgba(255,122,0,0.6)]'
            : 'hover:scale-[1.02]'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerFileInput();
          }
        }}
        title={imageSrc ? 'Click to change profile image' : 'Click or drop to upload photo'}
      >
        {/* Holographic Glowing Border Ring */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#FF7A00] via-[#FF3B30] to-[#00C853] opacity-40 group-hover:opacity-75 blur-md transition duration-700 pointer-events-none" />

        {/* Ambient Ring Frame */}
        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#111111] border-2 border-white/10 flex items-center justify-center shadow-2xl">
          {imageSrc ? (
            /* User uploaded real photo */
            <img
              id="user-avatar-image"
              src={imageSrc}
              alt="Abdulloh Abdulhamidov Profile"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            /* Default neutral placeholder icon (NO generated face) */
            <div
              id="user-avatar-placeholder"
              className="w-full h-full flex flex-col items-center justify-center bg-[#111111] text-neutral-400 p-4 text-center select-none"
            >
              <User className="w-16 h-16 sm:w-20 sm:h-20 text-neutral-600 group-hover:text-[#FF7A00] transition-colors stroke-[1.5]" />
            </div>
          )}

          {/* Hover Overlay with Controls */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center p-3 gap-2 text-white"
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerFileInput();
                    }}
                    className="p-2 rounded-xl bg-[#FF7A00] hover:bg-[#ff8c1a] text-black font-semibold transition-all shadow-lg flex items-center gap-1.5 text-xs"
                    title={imageSrc ? 'Replace photo' : 'Upload photo'}
                  >
                    {imageSrc ? <RefreshCw className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>{imageSrc ? 'Replace' : 'Upload'}</span>
                  </button>

                  {imageSrc && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="p-2 rounded-xl bg-red-600/80 hover:bg-red-600 text-white transition-all shadow-lg text-xs"
                      title="Remove uploaded photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-[9px] text-neutral-300 text-center font-mono">
                  JPG • PNG • WEBP
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Dragging indicator overlay */}
          {isDragging && (
            <div className="absolute inset-0 bg-[#FF7A00]/80 backdrop-blur-xs flex flex-col items-center justify-center text-black font-bold text-xs p-2">
              <Upload className="w-8 h-8 animate-bounce mb-1" />
              <span>Drop Image Here</span>
            </div>
          )}
        </div>

        {/* Circular Action Camera Trigger directly on avatar rim */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerFileInput();
          }}
          className="absolute bottom-1 right-1 w-10 h-10 sm:w-11 sm:h-11 bg-[#FF7A00] hover:bg-[#ff8c1a] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform border-4 border-[#050505] shadow-xl text-black z-20"
          title="Upload / Change Photo"
        >
          <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-white stroke-[2.5]" />
        </button>
      </div>

      {/* Visible Action Button & Helper info */}
      {showUploadButton && (
        <div className="mt-4 flex flex-col items-center gap-1.5">
          <button
            id="hero-upload-photo-btn"
            type="button"
            onClick={triggerFileInput}
            className="group/btn relative px-4 py-2 rounded-xl bg-[#18181b] hover:bg-[#222226] border border-white/15 hover:border-[#FF7A00]/50 text-neutral-200 hover:text-white transition-all duration-300 flex items-center gap-2 text-xs font-medium shadow-md"
          >
            <div className="w-5 h-5 rounded-lg bg-[#FF7A00]/20 text-[#FF7A00] flex items-center justify-center group-hover/btn:bg-[#FF7A00] group-hover/btn:text-black transition-colors">
              <Camera className="w-3 h-3 stroke-[2.5]" />
            </div>
            <span>{imageSrc ? 'Change Profile Photo' : 'Upload Photo'}</span>
          </button>

          {uploadSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Photo updated successfully!</span>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};
