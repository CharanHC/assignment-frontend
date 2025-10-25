import React, { useState, useRef } from "react";
import { Plus, ArrowRight, ArrowLeft, HelpCircle } from "lucide-react";
import ImageCard from "./ImageCard";

const IMAGES_PER_PAGE = 3;

const Gallery = () => {
  const [images, setImages] = useState([
    "https://picsum.photos/id/1011/200/200",
    "https://picsum.photos/id/1012/200/200",
    "https://picsum.photos/id/1013/200/200",
    "https://picsum.photos/id/1014/200/200",
    "https://picsum.photos/id/1015/200/200",
  ]);
  const [currentPage, setCurrentPage] = useState(0);

  const fileInputRef = useRef(null);

  // --- Functionality ---

  // Adds a placeholder image (Triggered by "ADD IMAGE" text)
  const handleAddPlaceholderImage = () => {
    const newImg = `https://picsum.photos/seed/${Math.random()}/200`;
    setImages((prevImages) => {
      const updatedImages = [...prevImages, newImg];
      const newTotalPages = Math.ceil(updatedImages.length / IMAGES_PER_PAGE);
      setCurrentPage(newTotalPages - 1);
      return updatedImages;
    });
  };

  // Opens the file dialog (Triggered by '+' icon)
  const handleOpenFilePicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Handles file selection from system storage
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages((prevImages) => {
          const updatedImages = [...prevImages, reader.result];
          const newTotalPages = Math.ceil(updatedImages.length / IMAGES_PER_PAGE);
          setCurrentPage(newTotalPages - 1);
          return updatedImages;
        });
      };
      reader.readAsDataURL(file);
    } else if (file) {
      alert("Please select an image file (e.g., JPG, PNG, GIF).");
    }
    event.target.value = '';
  };

  // --- Pagination Logic ---
  const totalPages = Math.ceil(images.length / IMAGES_PER_PAGE);
  
  const currentImages = images.slice(
    currentPage * IMAGES_PER_PAGE,
    (currentPage + 1) * IMAGES_PER_PAGE
  );

  const canGoPrev = currentPage > 0;
  const canGoNext = currentPage < totalPages - 1;

  const nextPage = () => {
    if (canGoNext) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (canGoPrev) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="bg-[#252A30] rounded-2xl p-8 shadow-xl transition-transform duration-300 hover:scale-[1.01] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] animate-fade-in border border-[#4A4F53]">
      <div className="flex items-center justify-between mb-6">
        
        {/* Left side: Icon and Title */}
        <div className="flex items-center gap-4">
          <div className="p-2 bg-black rounded-full text-white">
            <HelpCircle size={18} />
          </div>
          <div
            className="px-5 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-gray-900 to-black text-white shadow-lg"
          >
            Gallery
          </div>
        </div>
        
        {/* Right side: Button Group */}
        <div className="flex items-center gap-3">
          {/* Hidden file input */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />

          {/* Combined Add Image Button with split click handlers */}
          <div 
            className="flex items-center px-4 py-2 bg-black rounded-full text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-gray-900 cursor-pointer"
          >
            {/* Plus icon - triggers file picker */}
            <span 
              onClick={handleOpenFilePicker} 
              className="pr-2 border-r border-gray-700 mr-2"
            >
              <Plus size={18} />
            </span>
            {/* Text - triggers placeholder image */}
            <span onClick={handleAddPlaceholderImage}>
              ADD IMAGE
            </span>
          </div>

          {/* Arrow Buttons with dynamic disabled state */}
          <button 
            onClick={prevPage}
            disabled={!canGoPrev}
            className={`p-2 bg-black rounded-full transition-all duration-300 ${
              canGoPrev 
                ? 'text-white hover:scale-105 hover:bg-gray-900' 
                : 'text-gray-400 cursor-not-allowed opacity-50'
            }`}
          >
            <ArrowLeft size={18} />
          </button>
          <button 
            onClick={nextPage}
            disabled={!canGoNext}
            className={`p-2 bg-black rounded-full transition-all duration-300 ${
              canGoNext 
                ? 'text-white hover:scale-105 hover:bg-gray-900' 
                : 'text-gray-400 cursor-not-allowed opacity-50'
            }`}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-3 gap-5">
        {currentImages.map((src, i) => (
          <ImageCard key={src + i} src={src} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;