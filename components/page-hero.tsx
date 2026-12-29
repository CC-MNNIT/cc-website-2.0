import { imagePath } from '@/lib/assets';

type PageHeroProps = {
  number: string;
  kicker: string;
  title: string;
  italic?: string;
  description?: string;
  image?: string;
};

export default function PageHero({ number, kicker, title, italic, description, image }: PageHeroProps) {
  const heroStyle = image
    ? { backgroundImage: `linear-gradient(90deg,rgba(18,13,9,.75),rgba(18,13,9,.36)),url('${imagePath(image)}')`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : undefined;

  return (
    <section className="page-hero" style={heroStyle}>
      <div className="page-hero-contours" />
      <div className="page-hero-grain" />
      <div className="page-hero-content">
        <div className="page-hero-kicker">
          <div className="section-label"><span>{number}</span> / {kicker}</div>
          <span className="page-hero-rule" />
        </div>
        <h1>{title} {italic && <em>{italic}</em>}<span className="period">.</span></h1>
        {description && <p>{description}</p>}
      </div>
      <span className="page-coordinate">MNNIT ALLAHABAD · INDIA</span>
    </section>
  );
}
