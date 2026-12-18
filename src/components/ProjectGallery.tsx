import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/plugins/captions.css";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

export type GallerySlide = { src: string; alt: string };

export default function ProjectGallery({
  slides,
  index,
  root,
  onClose,
}: {
  slides: GallerySlide[];
  index: number;
  root: Element | null;
  onClose: () => void;
}) {
  return (
    <Lightbox
      open
      index={index}
      portal={{ root }}
      labels={{
        "Show captions": "Показать подписи",
        "Hide captions": "Скрыть подписи",
        Close: "Закрыть",
        Previous: "Предыдущий скриншот",
        Next: "Следующий скриншот",
        "Zoom in": "Увеличить",
        "Zoom out": "Уменьшить",
        Thumbnails: "Миниатюры",
        "Photo gallery": "Галерея скриншотов",
        Lightbox: "Просмотр скриншотов",
        Slide: "Скриншот",
        Carousel: "Галерея",
        "{index} of {total}": "{index} из {total}",
      }}
      close={onClose}
      slides={slides.map((slide) => ({ ...slide, description: slide.alt }))}
      plugins={[Thumbnails, Zoom, Counter, Captions]}
      carousel={{ finite: slides.length <= 1 }}
      styles={{
        root: {
          "--yarl__color_backdrop": "rgba(8, 9, 12, 0.92)",
          "--yarl__color_button": "rgba(230, 232, 236, 0.7)",
          "--yarl__color_button_active": "rgba(230, 232, 236, 1)",
        },
      }}
    />
  );
}
