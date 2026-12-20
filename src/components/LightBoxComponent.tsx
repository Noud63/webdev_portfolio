import React from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface LightBoxComponentProps {
  image: string | null;
  isOpen?: boolean;
  onClose?: () => void;
}

const LightBoxComponent: React.FC<LightBoxComponentProps> = ({
  image,
  isOpen = false,
  onClose
}) => {
  const slides = image ? [{ src: image }] : [];

  return (
    <Lightbox
      open={isOpen}
      close={onClose}
      slides={slides}
      styles={{
        '--yarl__bgColor': "#1d0431",
        '--yarl__textColor': "#ff7000"
      }}
    />
  );
};

export default LightBoxComponent;