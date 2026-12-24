import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import FullScreen from "yet-another-react-lightbox/plugins/fullscreen";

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
        plugins={[Zoom,FullScreen]}
      close={onClose}
      slides={slides}
      index={currentIndex}
      styles={{
        container:{'--yarl__color_backdrop': "rgba(0, 0, 0, .7)"},
      }}
       zoom={{
        scrollToZoom:true,
        maxZoomPixelRatio:5
      }}
    />
  );
};

export default LightBoxComponent;