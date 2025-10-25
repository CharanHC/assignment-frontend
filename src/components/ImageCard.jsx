import React from "react";

const ImageCard = ({ src }) => {
  return (
    // Set to rounded-xl for a better match to the design
    <div className="rounded-xl overflow-hidden shadow-md hover:shadow-[0_8px_20px_rgba(255,255,255,0.1)] transform hover:scale-105 transition-all duration-300">
      {/* Used aspect-square to ensure images are perfectly square */}
      <img 
        src={src} 
        alt="Gallery" 
        className="w-full aspect-square object-cover" 
      />
    </div>
  );
};

export default ImageCard;