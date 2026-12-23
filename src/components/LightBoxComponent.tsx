import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface LightBoxComponentProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

const LightBoxComponent: React.FC<LightBoxComponentProps> = ({
  images,
  currentIndex,
  isOpen,
  onClose,
}) => {
  // Create slides array from images array
  const slides = images.map(image => ({ src: `${import.meta.env.BASE_URL}${image.replace(/^\//, '')}` }));

  return (
    <Lightbox
      open={isOpen}
      close={onClose}
      slides={slides}
      index={currentIndex}
      styles={{
        container:{'--yarl__color_backdrop': "rgba(0, 0, 0, .7)"},
        slide: {
          // Ensure images fit within the viewport
          maxHeight: '90vh',
          maxWidth: '90vw',
          objectFit: 'contain'
        }
      }}
    />
  );
};

export default LightBoxComponent;