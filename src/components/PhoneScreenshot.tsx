import Image from "next/image";

type PhoneScreenshotProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  caption?: boolean;
  /** Use contain for square logos so they are not stretched in the phone frame. */
  contain?: boolean;
  /** Landscape / wide screenshots that should not be forced into a tall phone crop. */
  wide?: boolean;
};

export default function PhoneScreenshot({
  src,
  alt,
  title,
  width,
  height,
  priority = false,
  className = "",
  caption = false,
  contain = false,
  wide = false,
}: PhoneScreenshotProps) {
  if (wide) {
    return (
      <figure className={`mx-auto w-full max-w-[280px] sm:max-w-[320px] ${className}`}>
        <div className="overflow-hidden rounded-2xl border-2 border-accent/30 bg-[#061A10] p-1.5 shadow-[0_16px_36px_rgba(0,0,0,0.4)]">
          <div className="overflow-hidden rounded-xl bg-black">
            <Image
              src={src}
              alt={alt}
              title={title}
              width={width}
              height={height}
              className="h-auto w-full object-contain object-top"
              priority={priority}
              quality={90}
              sizes="(max-width: 640px) 280px, 320px"
            />
          </div>
        </div>
        {caption ? (
          <figcaption className="mt-3 text-center text-sm font-semibold text-gray-200">
            {title}
          </figcaption>
        ) : (
          <figcaption className="sr-only">{title}</figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={`mx-auto w-full max-w-[200px] sm:max-w-[220px] ${className}`}>
      <div className="phone-frame">
        <span aria-hidden="true" className="phone-frame__side phone-frame__side--left" />
        <span aria-hidden="true" className="phone-frame__side phone-frame__side--right" />
        <div aria-hidden="true" className="phone-frame__notch">
          <span className="phone-frame__speaker" />
          <span className="phone-frame__camera" />
        </div>
        <div
          className={`phone-frame__screen ${contain ? "flex aspect-[9/16] items-center justify-center bg-[#0E7A36]" : ""}`}
        >
          <Image
            src={src}
            alt={alt}
            title={title}
            width={width}
            height={height}
            className={
              contain
                ? "h-auto w-[92%] object-contain"
                : "h-auto w-full object-cover object-top"
            }
            priority={priority}
            quality={90}
            sizes="(max-width: 640px) 200px, 220px"
          />
        </div>
        <span aria-hidden="true" className="phone-frame__home" />
      </div>
      {caption ? (
        <figcaption className="mt-4 text-center text-sm font-semibold text-gray-200">
          {title}
        </figcaption>
      ) : (
        <figcaption className="sr-only">{title}</figcaption>
      )}
    </figure>
  );
}
