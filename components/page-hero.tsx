import Link from "next/link";
import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imageCaption,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}) {
  return (
    <section className={`page-hero${image ? " page-hero-image" : ""}`}>
      {image && <Image className="page-hero-image-element" src={image} alt={imageAlt || ""} fill priority sizes="100vw" />}
      {image && <div className="page-hero-shade" aria-hidden="true" />}
      {image && imageCaption && <span className="page-hero-image-caption">{imageCaption}</span>}
      <div className="site-container page-hero-inner">
        <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>{eyebrow}</span></div>
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-description">{description}</p>
      </div>
    </section>
  );
}
