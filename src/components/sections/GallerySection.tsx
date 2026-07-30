import clinic1 from "@/assets/clinic-1.jpg";
import clinic2 from "@/assets/clinic-2.jpg";
import hair from "@/assets/hair-model.jpg";
import wellness from "@/assets/wellness-model.jpg";
import skin from "@/assets/hero-skin.jpg";
import { Reveal } from "@/components/ui-luxe/Reveal";
import { SectionHeading } from "@/components/ui-luxe/SectionHeading";

const images = [
  { src: clinic1, alt: "Clinic reception", span: "sm:row-span-1" },
  { src: clinic2, alt: "Treatment room", span: "sm:row-span-2" },
  { src: skin, alt: "Skin care results", span: "sm:row-span-2" },
  { src: hair, alt: "Healthy hair after therapy", span: "sm:row-span-1" },
  { src: wellness, alt: "Wellness and nutrition programme", span: "sm:row-span-1" },
];

export function GallerySection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside the clinic"
          description="Hospital-grade sterility, wrapped in an interior designed to feel like anything but a hospital."
        />
        <div className="mt-14 grid auto-rows-[13rem] grid-cols-1 gap-5 sm:grid-cols-3">
          {images.map((image, i) => (
            <Reveal key={image.alt} delay={i * 0.06} className={`${image.span} min-h-0`}>
              <div className="group h-full overflow-hidden rounded-3xl gradient-border">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
