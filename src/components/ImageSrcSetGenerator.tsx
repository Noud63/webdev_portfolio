import React from "react";

// Helper function to generate srcSet from an array of image paths
export const generateSrcSet = (imagePaths: string[]): string => {
  return imagePaths.map(path => `${path} 1x`).join(", ");
};

// Component to generate img tag with srcSet
interface ImageWithSrcSetProps {
  imagePaths: string[];
  alt: string;
  className?: string;
}

export const ImageWithSrcSet: React.FC<ImageWithSrcSetProps> = ({
  imagePaths,
  alt,
  className = ""
}) => {
  const srcSet = generateSrcSet(imagePaths);

  return (
    <img
      src={imagePaths[0]}
      alt={alt}
      srcSet={srcSet}
      className={className}
    />
  );
};